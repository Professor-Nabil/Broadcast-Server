import { WebSocket } from "ws";
import { createMessage } from "./utils.js";

export class BroadcastClient {
  private ws: WebSocket;

  constructor(url: string) {
    this.ws = new WebSocket(url);
    this.setup();
  }

  private setup() {
    this.ws.on("open", () => {
      console.log("Connected to server");
    });

    this.ws.on("message", (data) => {
      console.log("Received:", data.toString());
    });

    this.ws.on("error", (err) => {
      console.error("Connection error:", err);
    });
  }

  public send(payload: string) {
    if (this.ws.readyState === WebSocket.OPEN) {
      const msg = createMessage("chat", payload);
      this.ws.send(JSON.stringify(msg));
    } else {
      console.error("Client not connected");
    }
  }

  public close() {
    this.ws.close();
  }
}
