import { useWebSocket } from "./hooks/useWebSocket";
import ThemeWrapper from "./components/ui/ThemeWrapper";
import ChatWindow from "./components/chat/ChatWindow";
import { useUIStore } from "./store/uiStore";

export default function App() {
  const { sendMessage } = useWebSocket();
  const { resetUI } = useUIStore();

  return (
    <ThemeWrapper>
      <div className="flex flex-col h-screen max-w-3xl mx-auto">
        <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-700/50">
          <div className="flex items-center gap-3">
            <span className="text-emerald-400 text-xl">⬡</span>
            <h1 className="text-sm font-semibold tracking-widest uppercase text-zinc-300">
              Seamless Agent
            </h1>
          </div>
          <button
            onClick={resetUI}
            className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            Reset UI
          </button>
        </header>

        <main className="flex-1 overflow-hidden">
          <ChatWindow onSend={sendMessage} />
        </main>
      </div>
    </ThemeWrapper>
  );
}