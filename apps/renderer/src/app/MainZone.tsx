export function MainZone() {
  return (
    <section
      data-testid="main-zone"
      className="flex w-[360px] shrink-0 flex-col border-l border-border bg-panel"
    >
      <header className="flex h-14 items-center border-b border-border px-5">
        <span className="text-sm font-medium text-foreground">Files</span>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-panel-muted text-lg font-semibold text-muted">
          F
        </div>
        <p className="text-sm text-foreground">Select a file to open</p>
        <p className="max-w-[260px] text-xs leading-relaxed text-muted">
          File tree and editor are out of scope for Phase 2.
        </p>
      </div>
    </section>
  );
}
