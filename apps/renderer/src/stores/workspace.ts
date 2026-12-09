import { create } from 'zustand';
import type { FileEntry } from '@mikode/shared';

interface WorkspaceState {
  workspacePath: string | null;
  workspaceName: string | null;
  tree: FileEntry[];
  selectedFile: string | null;
  fileContent: string;
  fileTruncated: boolean;
  loading: boolean;
  error: string | null;
  openWorkspace: () => Promise<void>;
  refreshTree: () => Promise<void>;
  selectFile: (path: string) => Promise<void>;
  setError: (message: string | null) => void;
}

export function formatWorkspaceError(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  const code = message.match(/E_[A-Z_]+/);
  return code?.[0] ?? message;
}

function workspaceApi() {
  const api = window.mikode?.workspace;
  if (!api) {
    throw new Error('E_BRIDGE_UNAVAILABLE');
  }
  return api;
}

let readRequest = 0;

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  workspacePath: null,
  workspaceName: null,
  tree: [],
  selectedFile: null,
  fileContent: '',
  fileTruncated: false,
  loading: false,
  error: null,

  openWorkspace: async () => {
    set({ loading: true, error: null });
    try {
      const info = await workspaceApi().open();
      set({
        workspacePath: info.path,
        workspaceName: info.name,
        tree: [],
        selectedFile: null,
        fileContent: '',
        fileTruncated: false,
      });
      const tree = await workspaceApi().list();
      set({ tree });
    } catch (error) {
      const message = formatWorkspaceError(error);
      if (!message.includes('E_OPEN_CANCELLED')) {
        set({ error: message });
      }
    } finally {
      set({ loading: false });
    }
  },

  refreshTree: async () => {
    if (!get().workspacePath) return;
    set({ loading: true, error: null });
    try {
      const tree = await workspaceApi().list();
      set({ tree });
    } catch (error) {
      set({ error: formatWorkspaceError(error) });
    } finally {
      set({ loading: false });
    }
  },

  selectFile: async (path: string) => {
    const request = ++readRequest;
    set({
      selectedFile: path,
      fileContent: '',
      fileTruncated: false,
      loading: true,
      error: null,
    });

    try {
      const result = await workspaceApi().read(path);
      if (request !== readRequest) return;
      set({ fileContent: result.content, fileTruncated: result.truncated });
    } catch (error) {
      if (request !== readRequest) return;
      set({ error: formatWorkspaceError(error), fileContent: '', fileTruncated: false });
    } finally {
      if (request === readRequest) {
        set({ loading: false });
      }
    }
  },

  setError: (message: string | null) => set({ error: message }),
}));
