import { WorkspaceView } from '../features/workspace/WorkspaceView';

export function MainZone() {
  return (
    <section data-testid="main-zone" className="flex min-w-0 flex-1 flex-col bg-background">
      <header className="flex h-14 items-center justify-between border-b border-border px-5">
        <span className="text-sm font-medium text-foreground">Files</span>
        <span className="text-[11px] text-muted">Workspace</span>
      </header>
      <WorkspaceView />
    </section>
  );
}
