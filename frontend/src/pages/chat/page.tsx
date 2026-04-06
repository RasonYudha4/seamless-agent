import { useEffect, useRef } from "react";
import { useChatStore } from "../../store/chatStore";
import MessageBubble from "./components/MessageBubble";
import ChatInput from "./components/ChatInput";

interface ChatWindowProps {
    onSend: (message: string) => void;
}

export default function ChatPage({ onSend }: ChatWindowProps) {
    const { messages, isTyping } = useChatStore();
    const bottomRef = useRef<HTMLDivElement | null>(null);

    const lastMessage = messages[messages.length - 1];
    const isWaitingForFirstToken = isTyping && lastMessage?.role === "user";

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    return (
        <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h- gap-2">
                        <span className="text-3xl">⬡</span>
                        <p className="text-sm">Start a conversation or ask to change the UI</p>
                    </div>
                )}

                {messages.map((msg) => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}

                {isWaitingForFirstToken && (
                    <div className="flex items-center gap-2 text-zinc-500 text-sm pl-2">
                        <div className="flex gap-1">
                            <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:0ms]" />
                            <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:150ms]" />
                            <span className="w-1.5 h-1.5 rounded-full animate-bounce [animation-delay:300ms]" />
                        </div>
                        <span>thinking...</span>
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            <ChatInput onSend={onSend} disabled={isTyping} />
        </div>
    );
}