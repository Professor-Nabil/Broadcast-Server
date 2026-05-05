import { describe, it, expect, vi } from "vitest";
import { BroadcastServer } from "../src/server.js";
import { WebSocket } from "ws";

describe("BroadcastServer Integration", () => {
  it("should broadcast messages to connected clients", async () => {
    const port = 8081;
    const server = new BroadcastServer(port);

    const client1 = new WebSocket(`ws://localhost:${port}`);
    const client2 = new WebSocket(`ws://localhost:${port}`);

    const receivedMessages: string[] = [];

    await new Promise<void>((resolve) => {
      let connected = 0;
      const check = () => {
        if (++connected === 2) resolve();
      };
      client1.on("open", check);
      client2.on("open", check);
    });

    client2.on("message", (data) => {
      receivedMessages.push(data.toString());
    });

    const testMsg = JSON.stringify({
      type: "chat",
      payload: "hello",
      timestamp: Date.now(),
    });
    client1.send(testMsg);

    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(receivedMessages).toContain(testMsg);

    client1.close();
    client2.close();
    server.stop();
  });
});
