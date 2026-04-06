import { create } from "zustand";
import type { Message } from "../types";

interface ChatStore {
  messages: Message[];
  isTyping: boolean;
  addMessage: (message: Omit<Message, "id">) => void;
  setTyping: (isTyping: boolean) => void;
  clearMessages: () => void;
  appendChunk: (chunk: string) => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: [],
  isTyping: false,

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, { ...message, id: crypto.randomUUID() }],
    })),

  setTyping: (isTyping) => set({ isTyping }),

  clearMessages: () => set({ messages: [] }),

  appendChunk: (chunk: string) =>
    set((state) => {
      const messages = [...state.messages];
      const lastIndex = messages.length - 1;
      const lastMessage = messages[lastIndex];

      if (lastMessage && lastMessage.role === "assistant") {
        messages[lastIndex] = {
          ...lastMessage,
          content: lastMessage.content + chunk,
        };
      } else {
        messages.push({
          id: Date.now().toString(),
          role: "assistant",
          content: chunk,
        });
      }

      return { messages };
    }),
}));
