import { beforeEach, describe, expect, it } from 'vitest';
import { useNavStore } from './nav';

describe('useNavStore', () => {
  beforeEach(() => {
    useNavStore.setState({ activeSection: 'chat' });
  });

  it('starts on chat', () => {
    expect(useNavStore.getState().activeSection).toBe('chat');
  });

  it('switches the active section', () => {
    useNavStore.getState().setActiveSection('files');
    expect(useNavStore.getState().activeSection).toBe('files');

    useNavStore.getState().setActiveSection('settings');
    expect(useNavStore.getState().activeSection).toBe('settings');
  });
});
