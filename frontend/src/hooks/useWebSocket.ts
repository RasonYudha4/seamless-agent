import { useCallback, useEffect, useRef } from "react";
import { useUIStore } from "../store/uiStore";
import { useChatStore } from "../store/chatStore";
import { parseMessage } from "../utils/messageParser";

const WS_URL = "ws://localhost:8000/api/v1/chat/ws";

interface UseWebSocketReturn {
    sendMessage: (message: string) => void;
}

export function useWebSocket(): UseWebSocketReturn {
    const ws = useRef<WebSocket | null>(null);
    const { applyUIChanges } = useUIStore();
    const { addMessage, setTyping } = useChatStore();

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
    }, []);

    const sendMessage = useCallback((message: string) => {
        if (ws.current?.readyState === WebSocket.OPEN) {
            setTyping(true);
            addMessage({ role: "user", content: message });
            ws.current.send(JSON.stringify({ message }));
        } 
    }, []);

    return { sendMessage }
}