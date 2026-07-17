import { Server } from "http";
import { WebSocketServer } from "ws";

import { browser } from "./browser.js";

export function setupWebSocket(server: Server) {
  const wss = new WebSocketServer({ server });

  wss.on("connection", (ws) => {
    console.log("client connected");
    let frameCount = 0;

    const interval = setInterval(async () => {
      try {
        if (ws.readyState !== WebSocket.OPEN) return;
        const screenshot = await browser.screenshot();
        frameCount++;
        if (frameCount % 10 === 0) {
          console.log(`sent frame #${frameCount}`);
        }

        ws.send(
          JSON.stringify({
            type: "frame",
            image: `data:image/png;base64,${screenshot.toString("base64")}`,
          }),
        );
      } catch (err) {
        console.error("screenshot error:", err);
      }
    }, 100);

    ws.on("message", async (data) => {
      try {
        const message = JSON.parse(data.toString());
        console.log("received:", message);

        switch (message.type) {
          case "click":
            console.log(`clicking at x=${message.x}, y=${message.y}`);
            await browser.click(message.x, message.y);
            console.log("click executed");
            break;

          default:
            console.warn("unknown message:", message);
        }
      } catch (err) {
        console.error("message error:", err);
      }
    });

    ws.on("close", () => {
      console.log("client disconnected");
      clearInterval(interval);
    });

    ws.on("error", (err) => {
      console.error(err);
      clearInterval(interval);
    });
  });
}
