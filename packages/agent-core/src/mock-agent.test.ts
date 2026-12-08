import { describe, expect, it } from 'vitest';
import type { AgentEvent } from '@mikode/shared';
import { MockAgent } from './mock-agent';

const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

describe('MockAgent', () => {
  it('emits session.started exactly once and returns the session id', async () => {
    const agent = new MockAgent();
    const events: AgentEvent[] = [];
    const unsubscribe = agent.onEvent((event) => {
      events.push(event);
    });

    const result = await agent.start({ workspacePath: '/tmp/workspace', prompt: 'hello' });
    await flush();

    expect(events).toHaveLength(1);
    const event = events[0];
    if (!event) throw new Error('expected session.started event');
    expect(event.type).toBe('session.started');
    if (event.type === 'session.started') {
      expect(event.sessionId).toBe(result.sessionId);
      expect(typeof event.at).toBe('number');
    }

    unsubscribe();
    await agent.cancel(result.sessionId);
    await flush();
    expect(events).toHaveLength(1);
  });

  it('uses a provided sessionId', async () => {
    const agent = new MockAgent();
    const events: AgentEvent[] = [];
    agent.onEvent((event) => events.push(event));

    const result = await agent.start({
      workspacePath: '/tmp/workspace',
      prompt: 'hello',
      sessionId: 'session-1',
    });
    await flush();

    expect(result.sessionId).toBe('session-1');
    expect(events[0]).toMatchObject({ type: 'session.started', sessionId: 'session-1' });
  });
});
