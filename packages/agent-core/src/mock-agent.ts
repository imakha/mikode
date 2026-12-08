import type { AgentController, AgentEvent, StartAgentInput } from '@mikode/shared';

/**
 * Phase 1 stub. It only proves the AgentController contract: a start emits
 * exactly one `session.started` event. No model, tools or Electron APIs.
 */
export class MockAgent implements AgentController {
  private readonly listeners = new Set<(event: AgentEvent) => void>();

  async start(input: StartAgentInput): Promise<{ sessionId: string }> {
    const sessionId = input.sessionId ?? `mock-${Date.now().toString(36)}`;

    queueMicrotask(() => {
      this.emit({ type: 'session.started', sessionId, at: Date.now() });
    });

    return { sessionId };
  }

  async cancel(_sessionId: string): Promise<void> {
    // No running work exists in Phase 1.
  }

  onEvent(listener: (event: AgentEvent) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(event: AgentEvent): void {
    for (const listener of this.listeners) {
      listener(event);
    }
  }
}
