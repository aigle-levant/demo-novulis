import { WS_URL } from "./config";

let socket: WebSocket | null = null;

export function connect(onFrame: (image: string) => void) {
   socket = new WebSocket(WS_URL);

  socket.onopen = () => {
    console.log("connected");
  };

  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);

    if (message.type === "frame") {
      onFrame(message.image);
    }
  };

  socket.onclose = () => {
    console.log("disconnected");
  };
}

export function sendClick(x: number, y: number) {
  if (!socket) return;

  socket.send(
    JSON.stringify({
      type: "click",
      x,
      y,
    }),
  );
}

export function disconnect() {
  socket?.close();
}
