# ADR 0001 — Phase 1 monorepo scaffold

## Status

Accepted.

## Context

MIKOde needs a maintainable shell before any AI integration. The stack is fixed:
Electron, electron-vite, electron-builder, TypeScript (strict), React 18, Vite,
Zustand, Tailwind CSS, pnpm workspaces, ESLint, Prettier, `tsc --noEmit` and
Vitest. AI is explicitly out of scope for this phase.

## Decision

Use a pnpm workspace with three application packages and a shared contract:

- `apps/desktop` owns the Electron main process and the preload bridge.
- `apps/renderer` is a Vite/React application with sidebar, chat and main zones.
- `packages/shared` contains the frozen `AgentEvent` / `AgentController`
  contract and IPC channel names.
- `packages/agent-core` contains pure logic and the Phase 1 `MockAgent`.
- `tests/e2e` and `scripts/fake-agent.js` are reserved placeholders.

Renderer and main are bundled by electron-vite from the repository root. The
production window is hardened with `contextIsolation`, `sandbox`, disabled
`nodeIntegration`, a CSP header and meta tag, denied popups and denied external
navigation. The preload bridge is intentionally empty.

## Consequences

- A single lockfile and one install command serve all packages.
- The agent contract can evolve without importing Electron into pure logic.
- There is no runtime IPC or AI integration yet; adding either requires an ADR.
- The macOS deployment target is 12.0 via electron-builder.
