export const IPC_CHANNELS = {
  agentStart: 'agent:start',
  agentCancel: 'agent:cancel',
  agentEvent: 'agent:event',
} as const;

export type IpcChannel = (typeof IPC_CHANNELS)[keyof typeof IPC_CHANNELS];
