import { useTheme } from '../theme';

export function SettingsZone() {
  const { theme, toggleTheme } = useTheme();

  return (
    <section data-testid="settings-zone" className="flex min-w-0 flex-1 flex-col bg-background">
      <header className="flex h-14 items-center border-b border-border px-6">
        <span className="text-sm font-medium text-foreground">Settings</span>
      </header>

      <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-6 py-10">
        <div>
          <h1 className="text-lg font-semibold text-foreground">Settings</h1>
          <p className="mt-1 text-xs text-muted">Minimal workspace preferences.</p>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border bg-panel p-4">
          <div>
            <div className="text-sm font-medium text-foreground">Theme</div>
            <div className="mt-0.5 text-xs text-muted">Currently using the {theme} theme.</div>
          </div>
          <button
            type="button"
            role="switch"
            data-testid="theme-toggle"
            aria-checked={theme === 'light'}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={toggleTheme}
            className="relative h-7 w-12 rounded-full border border-border bg-panel-muted transition-colors"
          >
            <span
              className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-accent transition-[left] ${
                theme === 'light' ? 'left-6' : 'left-1'
              }`}
            />
          </button>
        </div>

        <p className="text-xs text-muted">More settings coming in Phase 7.</p>
      </div>
    </section>
  );
}
