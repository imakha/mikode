import type { WorkspaceApi } from '@mikode/shared';

declare global {
  interface Window {
    mikode: {
      workspace: WorkspaceApi;
    };
  }
}

export {};
