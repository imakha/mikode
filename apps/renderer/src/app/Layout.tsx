import { useTheme } from '../theme';
import { useNavStore } from '../stores/nav';
import { ChatZone } from './ChatZone';
import { MainZone } from './MainZone';
import { SettingsZone } from './SettingsZone';
import { Sidebar } from './Sidebar';
import { StatusBar } from './StatusBar';

export function Layout() {
  const activeSection = useNavStore((state) => state.activeSection);
  useTheme();

  return (
    <div data-testid="app-layout" className="flex h-full bg-background text-foreground">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1">
          {activeSection === 'settings' ? (
            <SettingsZone />
          ) : (
            <>
              <ChatZone className="flex-1" />
              {activeSection === 'files' && <MainZone />}
            </>
          )}
        </div>
        <StatusBar />
      </div>
    </div>
  );
}
