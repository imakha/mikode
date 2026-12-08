import { useUiStore, type Section } from './store/ui';

const NAV: { id: Section; label: string }[] = [
  { id: 'chat', label: 'Chat' },
  { id: 'files', label: 'Files' },
  { id: 'settings', label: 'Settings' },
];

export function App() {
  const section = useUiStore((state) => state.section);
  const setSection = useUiStore((state) => state.setSection);
  const activeLabel = NAV.find((item) => item.id === section)?.label ?? 'Chat';

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#0b0b10] text-zinc-200">
      <aside className="flex w-60 shrink-0 flex-col border-r border-zinc-800/80 bg-[#0e0e14]">
        <div className="app-drag flex h-14 items-center gap-2.5 border-b border-zinc-800/80 pl-20 pr-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 text-xs font-semibold text-zinc-300">
            M
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-zinc-100">MIKOde</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">Phase 1</div>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 p-2" aria-label="Primary">
          {NAV.map((item) => {
            const active = item.id === section;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[13px] transition-colors ${
                  active
                    ? 'bg-zinc-800/70 text-zinc-100'
                    : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    active ? 'bg-emerald-400' : 'bg-zinc-600'
                  }`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-zinc-800/80 px-5 py-4 text-[11px] leading-relaxed text-zinc-500">
          Scaffold only.
          <br />
          No agent connected.
        </div>
      </aside>

      <section className="flex w-[420px] shrink-0 flex-col border-r border-zinc-800/80">
        <header className="app-drag flex h-14 items-center justify-between border-b border-zinc-800/80 px-5">
          <span className="text-sm font-medium text-zinc-200">Chat</span>
          <span className="rounded border border-zinc-700 px-2 py-0.5 text-[10px] uppercase tracking-wider text-zinc-500">
            Not connected
          </span>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-lg font-semibold text-zinc-500">
            M
          </div>
          <div>
            <p className="text-sm text-zinc-300">Agent is not connected</p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Phase 1 is a shell only. Conversation messages will live here in the next phase.
            </p>
          </div>
        </div>

        <div className="border-t border-zinc-800/80 p-4">
          <div className="rounded-md border border-dashed border-zinc-800 px-3 py-2 text-xs text-zinc-600">
            Composer arrives with the agent phase.
          </div>
        </div>
      </section>

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="app-drag flex h-14 items-center justify-between border-b border-zinc-800/80 px-6">
          <span className="text-sm font-medium text-zinc-200">{activeLabel}</span>
          <span className="text-[11px] text-zinc-600">No workspace open</span>
        </header>

        <div className="flex flex-1 items-center justify-center p-8">
          <div className="w-full max-w-xl rounded-lg border border-dashed border-zinc-800 p-10 text-center">
            <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">Main</div>
            <h1 className="mt-3 text-xl font-semibold text-zinc-200">Nothing here yet</h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              The scaffold renders three zones. Project explorer, editor and agent output land in
              the next phases.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
