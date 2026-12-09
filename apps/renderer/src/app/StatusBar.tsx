const APP_VERSION = '0.1.0';

export function StatusBar() {
  return (
    <footer
      data-testid="statusbar"
      className="flex h-8 shrink-0 items-center justify-between border-t border-border bg-panel px-4 text-[11px] text-muted"
    >
      <span>MIKOde v{APP_VERSION}</span>
      <span className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        Ready
      </span>
    </footer>
  );
}
