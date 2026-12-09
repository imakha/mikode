export interface WorkspaceInfo {
  path: string;
  name: string;
}

export interface FileEntry {
  name: string;
  path: string;
  isDirectory: boolean;
  size?: number;
}

export interface ReadFileResult {
  content: string;
  truncated: boolean;
}

export interface WorkspaceApi {
  open(): Promise<WorkspaceInfo>;
  list(relPath?: string): Promise<FileEntry[]>;
  read(relPath: string): Promise<ReadFileResult>;
}
