# Project Context: Broadcast Server

This file serves as the definitive source of truth for the project state and requirements.

## Project Scope

- Build a WebSocket-based CLI broadcast server.
- Enables real-time message exchange between multiple connected clients.

## Core Mandates & Rules

- **TDD First:** All features must be driven by tests (`vitest`).
- **Tooling:** Use `tsx` for execution, `tsc` for type checking, `vitest` for testing.
- **Workflow:**
  - Always run `npm run check` (as defined in global context) before running tests.
  - Adhere to the established `package.json` setup (ES modules, `tsc --noEmit`).
- **CLI Commands:**
  - `broadcast-server start --port <port>`
  - `broadcast-server connect --url <ws://host:port>`

## Architectural Standards

- **Language:** TypeScript
- **Networking:** `ws` (WebSockets)
- **CLI:** `commander`
- **File Structure:** Adhere to `wiki/PLAN.md`.

## Development State

- **Goal:** MVP implementation (WebSocket relay).
- **Security:** Input sanitization and payload limits.
- **Graceful Handling:** Proper cleanup of sockets and shutdown signals.

## Communication Protocol

- Use JSON payloads: `{ type: string, payload: string, timestamp: number }`.
