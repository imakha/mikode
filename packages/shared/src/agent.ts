export type AgentEvent =
  | { type: 'session.started'; sessionId: string; at: number }
  | { type: 'message.delta'; sessionId: string; text: string }
  | { type: 'message.completed'; sessionId: string; text: string }
  | { type: 'tool.call'; sessionId: string; tool: string; input: unknown }
  | { type: 'tool.result'; sessionId: string; tool: string; ok: boolean; output: unknown }
  | { type: 'session.error'; sessionId: string; code: string; message: string }
  | { type: 'session.ended'; sessionId: string; reason: 'done' | 'cancelled' | 'error' };

export interface StartAgentInput {
  workspacePath: string;
  prompt: string;
  sessionId?: string;
}

export interface AgentController {
  start(input: StartAgentInput): Promise<{ sessionId: string }>;
  cancel(sessionId: string): Promise<void>;
  onEvent(listener: (e: AgentEvent) => void): () => void;
}
