import type { Message } from "../../types";

interface MessageBubbleProps {
    message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
    const isUser = message.role === "user";

    return (
        <div className={`flex w-full mb-4 ${isUser ? "justify-end" : "justify-start"}`}>
            {!isUser && (
                <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-xs font-bold mr-3 mt-1 shrink-0">
                    AI
                </div>
            )}

            <div
                className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${isUser
                        ? "bg-zinc-700 text-zinc-100 rounded-tr-sm"
                        : "bg-zinc-800/80 text-zinc-200 rounded-tl-sm border border-zinc-700/50"
                    }`}
            >
                {message.content}
            </div>

            {isUser && (
                <div className="w-7 h-7 rounded-full bg-zinc-500 flex items-center justify-center text-xs font-bold ml-3 mt-1 shrink-0">
                    U
                </div>
            )}
        </div>
    );
}