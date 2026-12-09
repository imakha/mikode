import { FileTree } from './FileTree';
import { useWorkspaceStore } from '../../stores/workspace';

export function WorkspaceView() {
  const workspacePath = useWorkspaceStore((state) => state.workspacePath);
  const workspaceName = useWorkspaceStore((state) => state.workspaceName);
  const tree = useWorkspaceStore((state) => state.tree);
  const selectedFile = useWorkspaceStore((state) => state.selectedFile);
  const fileContent = useWorkspaceStore((state) => state.fileContent);
  const fileTruncated = useWorkspaceStore((state) => state.fileTruncated);
  const loading = useWorkspaceStore((state) => state.loading);
  const error = useWorkspaceStore((state) => state.error);
  const openWorkspace = useWorkspaceStore((state) => state.openWorkspace);
  const refreshTree = useWorkspaceStore((state) => state.refreshTree);
  const selectFile = useWorkspaceStore((state) => state.selectFile);
  const setError = useWorkspaceStore((state) => state.setError);

  if (!workspacePath) {
    return (
      <div className="flex min-h-0 flex-1 flex-col">
        {error && <ErrorBanner message={error} />}
        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-panel text-lg font-semibold text-muted">
            F
          </div>
          <p className="text-sm text-foreground">No folder open</p>
          <p className="max-w-sm text-xs leading-relaxed text-muted">
            Open a local folder to browse its files in read-only mode.
          </p>
          <button
            type="button"
            data-testid="open-folder"
            onClick={openWorkspace}
            disabled={loading}
            className="rounded-md bg-accent px-4 py-2 text-xs font-medium text-accent-foreground disabled:opacity-60"
          >
            {loading ? 'Opening…' : 'Open Folder'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1">
      <aside className="flex w-[280px] shrink-0 flex-col border-r border-border bg-panel">
        <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2">
          <div className="min-w-0">
            <div className="truncate text-xs font-medium text-foreground" title={workspacePath}>
              {workspaceName}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-muted">Read-only</div>
          </div>
          <div className="flex shrink-0 gap-1">
            <button
              type="button"
              data-testid="refresh-tree"
              onClick={refreshTree}
              disabled={loading}
              className="rounded border border-border px-2 py-1 text-[10px] text-muted hover:text-foreground disabled:opacity-50"
            >
              Refresh
            </button>
            <button
              type="button"
              data-testid="open-folder"
              onClick={openWorkspace}
              disabled={loading}
              className="rounded border border-border px-2 py-1 text-[10px] text-muted hover:text-foreground disabled:opacity-50"
            >
              Open
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-auto p-1">
          {tree.length > 0 ? (
            <FileTree
              key={workspacePath}
              entries={tree}
              selectedFile={selectedFile}
              onSelect={selectFile}
              onError={setError}
            />
          ) : (
            <div className="p-3 text-xs text-muted">
              {loading ? 'Loading…' : 'This folder is empty.'}
            </div>
          )}
        </div>
      </aside>

      <section className="flex min-w-0 flex-1 flex-col bg-background">
        {error && <ErrorBanner message={error} />}
        {selectedFile ? (
          <>
            <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
              <span className="truncate font-mono text-xs text-foreground" title={selectedFile}>
                {selectedFile}
              </span>
              <span className="shrink-0 rounded border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">
                Read-only
              </span>
            </header>
            {fileTruncated && (
              <div
                data-testid="truncated-notice"
                className="border-b border-border bg-panel px-4 py-2 text-xs text-muted"
              >
                File is larger than 1 MB — showing the first 1 MB.
              </div>
            )}
            {loading ? (
              <div className="p-4 text-xs text-muted">Reading…</div>
            ) : (
              <pre
                data-testid="file-content"
                className="min-h-0 flex-1 overflow-auto whitespace-pre p-4 font-mono text-xs leading-relaxed text-foreground"
              >
                {fileContent}
              </pre>
            )}
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <p className="text-sm text-foreground">Select a file to open</p>
            <p className="max-w-sm text-xs leading-relaxed text-muted">
              Files are displayed read-only; writing is out of scope for Phase 3.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      data-testid="workspace-error"
      role="alert"
      className="border-b border-red-900/60 bg-red-950/40 px-4 py-2 text-xs text-red-300"
    >
      {message}
    </div>
  );
}
