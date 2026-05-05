import { WebSocketServer, WebSocket } from "ws";
import { isValidMessage } from "./utils.js";

export class BroadcastServer {
  private wss: WebSocketServer;
  private clients: Set<WebSocket> = new Set();

  constructor(port: number) {
    this.wss = new WebSocketServer({ port });
    this.setup();
    console.log(`Server started on port ${port}`);
  }

  private setup() {
    this.wss.on("connection", (ws) => {
      this.clients.add(ws);
      console.log("Client connected");

      ws.on("message", (data) => {
        try {
          const message = JSON.parse(data.toString());
          if (isValidMessage(message)) {
            this.broadcast(data.toString());
          }
        } catch (e) {
          console.error("Invalid message format");
        }
      });

      ws.on("close", () => {
        this.clients.delete(ws);
        console.log("Client disconnected");
      });
    });
  }

  private broadcast(data: string) {
    for (const client of this.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data);
      }
    }
  }

  public stop() {
    this.wss.close();
  }
}
