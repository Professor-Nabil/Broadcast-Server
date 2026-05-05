#!/usr/bin/env node
import { Command } from "commander";
import { BroadcastServer } from "../src/server.js";
import { BroadcastClient } from "../src/client.js";

const program = new Command();

program
  .name("broadcast-server")
  .description("WebSocket broadcast CLI")
  .version("1.0.0");

program
  .command("start")
  .option("-p, --port <port>", "port to listen on", "8080")
  .action((options) => {
    const server = new BroadcastServer(parseInt(options.port));

    process.on("SIGINT", () => {
      server.stop();
      process.exit(0);
    });
  });

program
  .command("connect")
  .requiredOption("-u, --url <url>", "server URL")
  .action((options) => {
    const client = new BroadcastClient(options.url);

    process.stdin.on("data", (data) => {
      client.send(data.toString().trim());
    });

    process.on("SIGINT", () => {
      client.close();
      process.exit(0);
    });
  });

program.parse();
