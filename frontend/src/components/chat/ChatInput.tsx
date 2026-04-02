import { useState } from "react";

interface ChatInputProps {
    onSend: (message: string) => void;
    disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
    const [input, setInput] = useState<string>("");

    const handleSend = () => {
        const trimmed = input.trim();
        if (!trimmed || disabled) return;
        onSend(trimmed);
        setInput("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex items-end gap-3 p-4 border-t border-zinc-700/50 bg-zinc-900/80 backdrop-blur-sm">
            <textarea
                className="flex-1 resize-none bg-zinc-800 text-zinc-100 placeholder-zinc-500 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all min-h-11 max-h-40"
                placeholder="Ask anything or say 'change theme to dark blue'..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                disabled={disabled}
            />
            <button
                onClick={handleSend}
                disabled={disabled || !input.trim()}
                className="h-11 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-medium transition-all active:scale-95"
            >
                Send
            </button>
        </div>
    );
}