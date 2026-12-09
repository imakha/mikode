import { create } from 'zustand';

export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'mikode.theme';

function readStoredTheme(): Theme {
  try {
    if (typeof localStorage === 'undefined') return 'dark';
    return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    /* localStorage may be unavailable */
    return 'dark';
  }
}

function persistTheme(theme: Theme): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* persistence is best-effort until Phase 7 */
  }
}

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: readStoredTheme(),
  setTheme: (theme) => {
    persistTheme(theme);
    set({ theme });
  },
  toggleTheme: () =>
    set((state) => {
      const theme: Theme = state.theme === 'dark' ? 'light' : 'dark';
      persistTheme(theme);
      return { theme };
    }),
}));
