export interface ClickMessage {
  type: "click";
  x: number;
  y: number;
}

export interface FrameMessage {
  type: "frame";
  image: string;
}

export type SocketMessage = ClickMessage | FrameMessage;
