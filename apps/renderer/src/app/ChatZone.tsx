export function ChatZone({ className = '' }: { className?: string }) {
  return (
    <section data-testid="chat-zone" className={`flex min-w-0 flex-col bg-background ${className}`}>
      <header className="flex h-14 items-center justify-between border-b border-border px-6">
        <span className="text-sm font-medium text-foreground">Chat</span>
        <span className="rounded border border-border px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">
          Phase 6
        </span>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-panel text-lg font-semibold text-muted">
          M
        </div>
        <p className="text-sm text-foreground">Chat will appear here</p>
        <p className="max-w-sm text-xs leading-relaxed text-muted">
          The conversation surface is intentionally empty in Phase 2.
        </p>
      </div>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3">
          <input
            data-testid="chat-input"
            type="text"
            disabled
            placeholder="Message input"
            aria-label="Message input"
            className="h-10 min-w-0 flex-1 rounded-md border border-border bg-panel px-3 text-sm text-foreground placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-60"
          />
          <span className="shrink-0 rounded border border-border px-2 py-1 text-[10px] uppercase tracking-wider text-muted">
            Phase 6
          </span>
        </div>
      </div>
    </section>
  );
}
