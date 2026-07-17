import express from "express";
import cors from "cors";

import { browser } from "./browser.js";
import { setupWebSocket } from "./websocket.js";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

app.get("/", (_, res) => {
  res.json({
    message: "server is running",
  });
});

app.post("/start", async (_, res) => {
  try {
    await browser.start();

    res.json({
      success: true,
      message: "started browser",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "failed to start browser",
    });
  }
});

app.post("/navigate", async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: "URL required",
      });
    }

    await browser.navigate(url);

    res.json({
      success: true,
      message: `navigated to ${url}`,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: "navigation failed",
    });
  }
});

const server = app.listen(PORT, () => {
  console.log(`server's up at http://localhost:${PORT} ; enjoy~`);
});

setupWebSocket(server);
