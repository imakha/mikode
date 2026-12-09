import { ipcMain } from 'electron';
import { IPC_CHANNELS } from '@mikode/shared';
import { WorkspaceError, workspaceService } from '../services/workspace';

// zod is not a dependency in this scaffold; these payloads are small and are
// validated manually before they reach the filesystem.
function asRecord(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new WorkspaceError('E_INVALID_ARGUMENT');
  }
  return value as Record<string, unknown>;
}

function optionalRelPath(value: unknown): string | undefined {
  if (value === undefined) return undefined;
  const payload = asRecord(value);
  if (payload.relPath === undefined) return undefined;
  if (typeof payload.relPath !== 'string') {
    throw new WorkspaceError('E_INVALID_ARGUMENT');
  }
  return payload.relPath;
}

function requiredRelPath(value: unknown): string {
  const payload = asRecord(value);
  if (typeof payload.relPath !== 'string') {
    throw new WorkspaceError('E_INVALID_ARGUMENT');
  }
  return payload.relPath;
}

export function registerWorkspaceIpc(): void {
  ipcMain.handle(IPC_CHANNELS.workspaceOpen, async () => workspaceService.open());
  ipcMain.handle(IPC_CHANNELS.workspaceList, async (_event, payload: unknown) =>
    workspaceService.list(optionalRelPath(payload)),
  );
  ipcMain.handle(IPC_CHANNELS.workspaceRead, async (_event, payload: unknown) =>
    workspaceService.read(requiredRelPath(payload)),
  );
}
