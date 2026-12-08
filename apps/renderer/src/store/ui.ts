import { create } from 'zustand';

export type Section = 'chat' | 'files' | 'settings';

interface UiState {
  section: Section;
  setSection: (section: Section) => void;
}

export const useUiStore = create<UiState>((set) => ({
  section: 'chat',
  setSection: (section) => set({ section }),
}));
