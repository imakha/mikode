import { mkdtemp, mkdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MAX_FILE_BYTES, WorkspaceService } from './workspace';

let root: string;
let outside: string;
let service: WorkspaceService;

beforeEach(async () => {
  root = await mkdtemp(join(tmpdir(), 'mikode-workspace-'));
  outside = await mkdtemp(join(tmpdir(), 'mikode-outside-'));
  await writeFile(join(root, 'README.md'), '# MIKOde workspace\n');
  await mkdir(join(root, 'src'));
  await writeFile(join(root, 'src', 'index.ts'), 'export const value = 42;\n');
  await mkdir(join(root, 'node_modules'));
  await writeFile(join(root, 'node_modules', 'secret.js'), 'hidden\n');
  await writeFile(join(outside, 'secret.txt'), 'outside\n');
  service = new WorkspaceService(root);
});

afterEach(async () => {
  await rm(root, { recursive: true, force: true });
  await rm(outside, { recursive: true, force: true });
});

describe('WorkspaceService', () => {
  it('lists files and directories while hiding node_modules', async () => {
    const entries = await service.list();

    expect(entries.map((entry) => entry.name)).toEqual(['src', 'README.md']);
    expect(entries[0]?.isDirectory).toBe(true);
    expect(entries.some((entry) => entry.name === 'node_modules')).toBe(false);
  });

  it('lists a nested directory with workspace-relative paths', async () => {
    const entries = await service.list('src');

    expect(entries).toEqual([
      { name: 'index.ts', path: 'src/index.ts', isDirectory: false, size: 25 },
    ]);
  });

  it('reads a UTF-8 file', async () => {
    const result = await service.read('README.md');

    expect(result).toEqual({ content: '# MIKOde workspace\n', truncated: false });
  });

  it('rejects paths outside the workspace', async () => {
    await expect(service.read('../etc/passwd')).rejects.toThrow('E_PATH_OUTSIDE_WORKSPACE');
  });

  it('rejects symlinks that escape the workspace', async () => {
    await symlink(outside, join(root, 'escape'), 'dir');

    await expect(service.read('escape/secret.txt')).rejects.toThrow('E_PATH_OUTSIDE_WORKSPACE');
  });

  it('truncates files larger than 1 MiB', async () => {
    await writeFile(join(root, 'big.txt'), 'a'.repeat(MAX_FILE_BYTES + 64));

    const result = await service.read('big.txt');

    expect(result.truncated).toBe(true);
    expect(result.content).toHaveLength(MAX_FILE_BYTES);
  });
});
