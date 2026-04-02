export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface UIState {
  backgroundColor: string;
  color: string;
  fontSize: string;
  fontFamily: string;
  borderRadius: string;
  padding: string;
  layout: string;
}

export type WSMessageType = "chat_message" | "ui_change";

export interface WSChatMessage {
  type: "chat_message";
  content: string;
}

export interface WSUIChange {
  type: "ui_change";
  payload: Partial<UIState>;
}

export type WSMessage = WSChatMessage | WSUIChange;