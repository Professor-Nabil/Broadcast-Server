# Project Plan: Broadcast Server

## Tech Stack

- Language: TypeScript (Node.js)
- Runtime: Node.js
- Module System: ES Modules
- Networking: `ws` (WebSockets library)
- CLI framework: `commander`
- Tooling: `tsx`, `typescript`, `vitest`

## File Structure

```text
/
├── bin/
│   └── cli.ts        # CLI entry point (using commander)
├── src/
│   ├── server.ts     # Broadcast server logic
│   ├── client.ts     # Client connection/messaging logic
│   └── utils.ts      # Shared types and message parsers
├── tests/
│   ├── server.test.ts # Integration tests
│   └── client.test.ts
├── package.json
├── tsconfig.json
└── wiki/
```

## Schema

- Server: WebSocket server instance, registry of active `ws` client connections.
- Message Format: JSON (`{ type: string, payload: string, timestamp: number }`).

## Inputs/Outputs

- CLI commands:
  - `broadcast-server start --port <port>`
  - `broadcast-server connect --url <ws://host:port>`

## TODO

- [ ] Initialize project (package.json, tsconfig.json).
- [ ] Implement Server logic (WebSocket server, broadcast mechanism).
- [ ] Implement Client logic (WebSocket client, CLI interface).
- [ ] Add graceful shutdown handling.
- [ ] Add unit and integration tests.

## Error Handling Strategy

- Catch socket connection errors and retry or terminate with clear message.
- Server-side try-catch for broadcast operations to prevent server crash.
- Graceful shutdown on `SIGINT`/`SIGTERM`.

## Security Strategy

- Basic input validation (sanitize messages).
- Limit payload size to prevent DOS.
- For this iteration, no authentication, but design for extensibility (middleware).

## Testing Strategy

- Unit tests for message parsing/formatting logic.
- Integration tests using `vitest` to spin up a server instance and multiple client instances to verify message propagation.

## Database Strategy

- None required for MVP. If extended: simple `sqlite` or log-file storage for message history.
