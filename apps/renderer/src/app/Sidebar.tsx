import { useNavStore, type Section } from '../stores/nav';

const SECTIONS: { id: Section; label: string }[] = [
  { id: 'chat', label: 'Chat' },
  { id: 'files', label: 'Files' },
  { id: 'settings', label: 'Settings' },
];

export function Sidebar() {
  const activeSection = useNavStore((state) => state.activeSection);
  const setActiveSection = useNavStore((state) => state.setActiveSection);

  return (
    <aside
      data-testid="sidebar"
      className="flex w-60 shrink-0 flex-col border-r border-border bg-panel"
    >
      <div className="app-drag flex h-14 items-center gap-2.5 border-b border-border pl-20 pr-4">
        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-panel-muted text-xs font-semibold text-foreground">
          M
        </span>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-foreground">MIKOde</div>
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted">Phase 3</div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 p-2" aria-label="Primary">
        {SECTIONS.map((section) => {
          const active = section.id === activeSection;
          return (
            <button
              key={section.id}
              type="button"
              data-testid={`nav-${section.id}`}
              onClick={() => setActiveSection(section.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-left text-[13px] transition-colors ${
                active
                  ? 'bg-panel-muted text-foreground'
                  : 'text-muted hover:bg-panel-muted hover:text-foreground'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-accent' : 'bg-muted'}`} />
              {section.label}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-border px-5 py-4 text-[11px] leading-relaxed text-muted">
        UI scaffold only.
        <br />
        Agent integration in Phase 6.
      </div>
    </aside>
  );
}
