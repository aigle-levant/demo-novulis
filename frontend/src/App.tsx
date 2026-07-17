import { useEffect, useState } from "react";
import "./App.css";

import { startBrowser, navigate } from "./api";
import { connect, disconnect, sendClick } from "./socket";

export default function App() {
  const [image, setImage] = useState("");

  useEffect(() => {
    async function init() {
      await startBrowser();

      await navigate("https://usaco.guide/bronze/time-comp?lang=cpp");

      connect(setImage);
    }

    init();

    return () => {
      disconnect();
    };
  }, []);

  function handleClick(e: React.MouseEvent<HTMLImageElement>) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const scaleX = 1280 / rect.width;
    const scaleY = 720 / rect.height;

    sendClick(Math.round(x * scaleX), Math.round(y * scaleY));
  }

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "1rem",
        padding: "2rem",
      }}
    >
      <h1>Playwright Live Viewer</h1>

      <img
        src={image}
        alt="Browser"
        onClick={handleClick}
        style={{
          width: "1280px",
          maxWidth: "100%",
          border: "1px solid #ccc",
          borderRadius: "8px",
          cursor: "crosshair",
        }}
      />
    </main>
  );
}
