import { useCallback, useEffect, useRef } from "react";
import { useUIStore } from "../store/uiStore";
import { useChatStore } from "../store/chatStore";
import { parseMessage } from "../utils/messageParser";
import { useProfileStore } from "@/store/profileStore";
import { toast } from "sonner";
import { useNavigationStore } from "@/store/navigationStore";

const WS_URL = "ws://localhost:8000/api/v1/chat/ws";

interface UseWebSocketReturn {
  sendMessage: (message: string) => void;
}

export function useWebSocket(): UseWebSocketReturn {
  const ws = useRef<WebSocket | null>(null);
  const { applyUIChanges } = useUIStore();
  const { addMessage, setTyping } = useChatStore();

  const { updateProfile } = useProfileStore();

  useEffect(() => {
    ws.current = new WebSocket(WS_URL);

    ws.current.onopen = () => {
      console.log("[WS] Connected");
    };

    ws.current.onmessage = (event: MessageEvent) => {
      const msg = parseMessage(event.data);
      if (!msg) return;

      if (msg.type === "chat_message") {
        setTyping(false);
        addMessage({ role: "assistant", content: msg.content });
      }

      if (msg.type === "ui_change") {
        setTyping(false);
        applyUIChanges(msg.payload);

        toast.success("Theme Applied", {
          description: "The interface has been updated based on your request.",
        });
      }

      if (msg.type === "update_profile") {
        setTyping(false);
        updateProfile(msg.payload);

        const updatedKeys = Object.keys(msg.payload).join(", ");
        toast.success("Profile Updated", {
          description: `Successfully updated: ${updatedKeys}`,
        });
      }

      if (msg.type === "navigate") {
        setTyping(false);

        useNavigationStore
          .getState()
          .navigate(msg.payload.target, msg.payload.focus);

        toast.info(`Directed to ${msg.payload.target}`, {
          description: msg.payload.focus
            ? `Viewing data for: ${msg.payload.focus}`
            : "",
        });
      }

      if (msg.type === "chat_chunk") {
        setTyping(false);
        useChatStore.getState().appendChunk(msg.content);
      }
    };

    ws.current.onclose = () => {
      console.log("[WS] Disconnected");
    };

    ws.current.onerror = (err: Event) => {
      console.error("[WS] Error: ", err);
    };

    return () => {
      ws.current?.close();
    };
  }, [applyUIChanges, addMessage, setTyping, updateProfile]);

  const sendMessage = useCallback(
    (message: string) => {
      if (ws.current?.readyState === WebSocket.OPEN) {
        setTyping(true);
        addMessage({ role: "user", content: message });
        ws.current.send(JSON.stringify({ message }));
      }
    },
    [addMessage, setTyping],
  );

  return { sendMessage };
}
