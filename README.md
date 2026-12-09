# MIKOde

macOS desktop shell for a coding agent. Phase 2 adds the static three-zone UI
shell: no AI, no IPC, no network calls and no agent wiring.

## Stack

Electron 32, electron-vite, electron-builder, TypeScript (strict), React 18,
Vite 6, Zustand, Tailwind CSS, pnpm workspaces, ESLint, Prettier, Vitest and Playwright (Electron smoke).

## Commands

```bash
pnpm install
pnpm dev        # electron-vite dev window
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e   # Playwright Electron smoke test
pnpm build      # compile + electron-builder --dir
pnpm format
```

## Layout

- `apps/desktop` — Electron main process and preload.
- `apps/renderer` — React renderer with sidebar / chat / main zones.
- `packages/shared` — `AgentEvent` / `AgentController` contract and IPC channel names.
- `packages/agent-core` — pure agent logic; currently only `MockAgent`.
- `tests/e2e` — Playwright Electron smoke test.
- `docs/ADR` — architecture decision records.

## Security baseline

`contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, a strict
Content-Security-Policy header/meta, denied window creation and denied external
navigation. The preload bridge is intentionally empty in Phase 2.

Minimum macOS: 12.0.
