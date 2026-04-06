import type { WSMessage } from "../types";

export function parseMessage(raw: string): WSMessage | null {
  try {
    const msg = JSON.parse(raw);

    if (!msg.type) return null;

    switch (msg.type) {
      case "chat_message":
        console.log(msg);
        return { type: "chat_message", content: msg.content ?? "" };
      case "ui_change":
        console.log(msg);
        return { type: "ui_change", payload: msg.payload ?? {} };
      case "update_profile":
        console.log(msg);
        return { type: "update_profile", payload: msg.payload ?? {} };
      case "navigate":
        console.log(msg);
        return { type: "navigate", payload: msg.payload ?? {} };
      case "chat_chunk":
        console.log(msg);
        return { type: "chat_chunk", content: msg.content ?? "" };
      default:
        console.warn("[WS] Unknown message type:", msg.type);
        return null;
    }
  } catch (e) {
    console.error("[WS] Failed to parse message:", raw);
    return null;
  }
}
