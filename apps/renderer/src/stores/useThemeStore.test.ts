import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY, useThemeStore } from './theme';

const memory = new Map<string, string>();

const storage: Storage = {
  get length() {
    return memory.size;
  },
  clear: () => memory.clear(),
  getItem: (key) => memory.get(key) ?? null,
  key: (index) => Array.from(memory.keys())[index] ?? null,
  removeItem: (key) => {
    memory.delete(key);
  },
  setItem: (key, value) => {
    memory.set(key, String(value));
  },
};

describe('useThemeStore', () => {
  beforeEach(() => {
    memory.clear();
    vi.stubGlobal('localStorage', storage);
    useThemeStore.setState({ theme: 'dark' });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sets and persists the theme', () => {
    useThemeStore.getState().setTheme('light');

    expect(useThemeStore.getState().theme).toBe('light');
    expect(memory.get(THEME_STORAGE_KEY)).toBe('light');
  });

  it('toggles the theme and persists it', () => {
    useThemeStore.getState().toggleTheme();

    expect(useThemeStore.getState().theme).toBe('light');
    expect(memory.get(THEME_STORAGE_KEY)).toBe('light');

    useThemeStore.getState().toggleTheme();

    expect(useThemeStore.getState().theme).toBe('dark');
    expect(memory.get(THEME_STORAGE_KEY)).toBe('dark');
  });
});
