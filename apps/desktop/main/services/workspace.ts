import { realpathSync } from 'node:fs';
import { open as fsOpen, readFile, readdir, realpath, stat } from 'node:fs/promises';
import { basename, join, relative, resolve, sep } from 'node:path';
import type { FileEntry, ReadFileResult, WorkspaceInfo } from '@mikode/shared';

export const MAX_FILE_BYTES = 1024 * 1024;

const HIDDEN_NAMES = new Set(['node_modules', '.git', 'dist', 'out', 'build', '.DS_Store']);

export type WorkspaceErrorCode =
  | 'E_WORKSPACE_NOT_OPEN'
  | 'E_PATH_OUTSIDE_WORKSPACE'
  | 'E_OPEN_CANCELLED'
  | 'E_INVALID_ARGUMENT'
  | 'E_NOT_A_DIRECTORY'
  | 'E_NOT_A_FILE';

export class WorkspaceError extends Error {
  constructor(readonly code: WorkspaceErrorCode) {
    super(code);
    this.name = 'WorkspaceError';
  }
}

function toPosix(value: string): string {
  return value.split(sep).join('/');
}

export class WorkspaceService {
  private root: string | null = null;

  constructor(rootPath?: string) {
    if (rootPath) {
      this.root = realpathSync(rootPath);
    }
  }

  async open(): Promise<WorkspaceInfo> {
    const selected = await this.selectDirectory();
    if (!selected) {
      throw new WorkspaceError('E_OPEN_CANCELLED');
    }

    const root = await realpath(selected);
    const info = await stat(root);
    if (!info.isDirectory()) {
      throw new WorkspaceError('E_NOT_A_DIRECTORY');
    }

    this.root = root;
    return { path: root, name: basename(root) };
  }

  async list(relPath = ''): Promise<FileEntry[]> {
    const root = this.requireRoot();
    const target = await this.resolveRealPath(relPath);
    const info = await stat(target);
    if (!info.isDirectory()) {
      throw new WorkspaceError('E_NOT_A_DIRECTORY');
    }

    const dirents = await readdir(target, { withFileTypes: true });
    const entries: FileEntry[] = [];

    for (const dirent of dirents) {
      if (HIDDEN_NAMES.has(dirent.name)) {
        continue;
      }

      const absolute = join(target, dirent.name);
      let real: string;
      try {
        real = await realpath(absolute);
      } catch {
        continue;
      }

      if (!this.isInside(real)) {
        continue;
      }

      const entryInfo = await stat(real);
      const entry: FileEntry = {
        name: dirent.name,
        path: toPosix(relative(root, absolute)),
        isDirectory: entryInfo.isDirectory(),
      };

      if (!entry.isDirectory) {
        entry.size = entryInfo.size;
      }

      entries.push(entry);
    }

    entries.sort((a, b) => {
      if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

    return entries;
  }

  async read(relPath: string): Promise<ReadFileResult> {
    this.requireRoot();
    if (typeof relPath !== 'string') {
      throw new WorkspaceError('E_INVALID_ARGUMENT');
    }

    const target = await this.resolveRealPath(relPath);
    const info = await stat(target);
    if (!info.isFile()) {
      throw new WorkspaceError('E_NOT_A_FILE');
    }

    if (info.size > MAX_FILE_BYTES) {
      const handle = await fsOpen(target, 'r');
      try {
        const buffer = Buffer.alloc(MAX_FILE_BYTES);
        let total = 0;
        while (total < MAX_FILE_BYTES) {
          const { bytesRead } = await handle.read(buffer, total, MAX_FILE_BYTES - total, total);
          if (bytesRead === 0) break;
          total += bytesRead;
        }
        return {
          content: buffer.subarray(0, total).toString('utf8'),
          truncated: true,
        };
      } finally {
        await handle.close();
      }
    }

    return { content: await readFile(target, 'utf8'), truncated: false };
  }

  getRoot(): string | null {
    return this.root;
  }

  private async selectDirectory(): Promise<string | null> {
    const testWorkspace = process.env.MIKODE_TEST_WORKSPACE?.trim();
    if (testWorkspace) {
      return testWorkspace;
    }

    const { dialog } = await import('electron');
    const result = await dialog.showOpenDialog({ properties: ['openDirectory'] });
    return result.canceled ? null : (result.filePaths[0] ?? null);
  }

  private requireRoot(): string {
    if (!this.root) {
      throw new WorkspaceError('E_WORKSPACE_NOT_OPEN');
    }
    return this.root;
  }

  private async resolveRealPath(relPath: string): Promise<string> {
    const root = this.requireRoot();
    const absolute = resolve(root, relPath);
    this.assertInside(absolute);

    const real = await realpath(absolute);
    this.assertInside(real);
    return real;
  }

  private assertInside(absolute: string): void {
    if (!this.isInside(absolute)) {
      throw new WorkspaceError('E_PATH_OUTSIDE_WORKSPACE');
    }
  }

  private isInside(absolute: string): boolean {
    const root = this.requireRoot();
    const prefix = root.endsWith(sep) ? root : `${root}${sep}`;
    return absolute === root || absolute.startsWith(prefix);
  }
}

export const workspaceService = new WorkspaceService();
