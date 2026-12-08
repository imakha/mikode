import { contextBridge } from 'electron';

// Phase 1 intentionally exposes no privileged API.
contextBridge.exposeInMainWorld('mikode', Object.freeze({}));
