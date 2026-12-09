# MIKOde

macOS desktop shell for a coding agent. Phase 3 adds a read-only workspace:
open a folder, browse the file tree and preview files. No writes, no processes,
no AI and no network calls.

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
- `apps/renderer` — React renderer with sidebar, chat, workspace and settings.
- `packages/shared` — `AgentEvent` / `AgentController` contract and IPC channel names.
- `packages/agent-core` — pure agent logic; currently only `MockAgent`.
- `apps/desktop/main/services` — read-only WorkspaceService with path sandboxing.
- `tests/e2e` — Playwright Electron smoke test (workspace via `MIKODE_TEST_WORKSPACE`).
- `docs/ADR` — architecture decision records.

## Security baseline

`contextIsolation: true`, `sandbox: true`, `nodeIntegration: false`, a strict
Content-Security-Policy header/meta, denied window creation and denied external
navigation. The preload bridge exposes only `window.mikode.workspace` (open/list/read).

Minimum macOS: 12.0.
