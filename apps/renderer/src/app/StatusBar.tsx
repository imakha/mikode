import { useWorkspaceStore } from '../stores/workspace';

const APP_VERSION = '0.1.0';

export function StatusBar() {
  const workspaceName = useWorkspaceStore((state) => state.workspaceName);

  return (
    <footer
      data-testid="statusbar"
      className="flex h-8 shrink-0 items-center justify-between gap-4 border-t border-border bg-panel px-4 text-[11px] text-muted"
    >
      <span>MIKOde v{APP_VERSION}</span>
      <span data-testid="workspace-name" className="min-w-0 flex-1 truncate text-center">
        {workspaceName ?? 'No folder'}
      </span>
      <span className="flex shrink-0 items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        Ready
      </span>
    </footer>
  );
}
