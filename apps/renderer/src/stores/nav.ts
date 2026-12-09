import { create } from 'zustand';

export type Section = 'chat' | 'files' | 'settings';

interface NavState {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

export const useNavStore = create<NavState>((set) => ({
  activeSection: 'chat',
  setActiveSection: (activeSection) => set({ activeSection }),
}));
