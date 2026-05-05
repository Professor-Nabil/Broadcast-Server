# Broadcast Server

A simple WebSocket-based CLI broadcast server for real-time communication.

---

## Usage

You can run the server and clients using the provided npm scripts.

### 1. Start the Server

Open a terminal and run:

```bash
npm run start:server
```

**Expected Output:**

```text
Server started on port 8080
```

### 2. Connect as a Client

```bash
# Open a new terminal window and run:
npm run start:client1
# Open a new terminal window and run:
npm run start:client2
```

**Expected Output:**

```text
Connected to server
```

### 3. Send Messages

Once connected, type your message in the client terminal and press `Enter`.

```text
Hello, world!
```

The message will be broadcasted to all other connected clients. They will see:

```text
Received: {"type":"chat","payload":"Hello, world!","timestamp":1716555555555}
```

---

## Available Scripts

| Script                  | Description                                         |
| :---------------------- | :-------------------------------------------------- |
| `npm run start:server`  | Starts the WebSocket server (defaults to port 8080) |
| `npm run start:client1` | Connects a client to the server                     |
| `npm run start:client2` | Connects a second client for testing                |
| `npm test`              | Runs the vitest suite                               |
| `npm run check`         | Runs TypeScript type checking                       |

---

[Roadmap.sh](https://roadmap.sh/projects/broadcast-server)
