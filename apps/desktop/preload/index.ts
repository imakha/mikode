import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS } from '@mikode/shared';
import type { FileEntry, ReadFileResult, WorkspaceApi, WorkspaceInfo } from '@mikode/shared';

const workspace: WorkspaceApi = {
  open: (): Promise<WorkspaceInfo> => ipcRenderer.invoke(IPC_CHANNELS.workspaceOpen),
  list: (relPath?: string): Promise<FileEntry[]> =>
    ipcRenderer.invoke(IPC_CHANNELS.workspaceList, relPath === undefined ? {} : { relPath }),
  read: (relPath: string): Promise<ReadFileResult> =>
    ipcRenderer.invoke(IPC_CHANNELS.workspaceRead, { relPath }),
};

contextBridge.exposeInMainWorld('mikode', { workspace });
