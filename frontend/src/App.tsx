import { useState } from "react";
import { MessageCircle, X } from "lucide-react"; // Assuming you use lucide-react (standard with shadcn)
import { useWebSocket } from "./hooks/useWebSocket";
import ThemeWrapper from "./components/ThemeWrapper";
import { useUIStore } from "./store/uiStore";
import { Sidebar } from "./components/SideBar";
import ChatPage from "./pages/chat/page";
import ProfilePage from "./pages/profile/page";
import DepartmentPage from "./pages/department/page";
import { Toaster } from "sonner";
import { useNavigationStore } from "./store/navigationStore";

export default function App() {
  const { sendMessage } = useWebSocket();
  const { resetUI } = useUIStore();

  const { activeTab, navigate } = useNavigationStore();
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <ThemeWrapper>
      <Toaster position="top-right" theme="dark" />
      <div className="flex h-screen w-full overflow-hidden">

        <Sidebar activeTab={activeTab} setActiveTab={(tab) => navigate(tab)} />

        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center justify-end px-6 py-4 border-b border-zinc-700/50 h-17.25`">
            <button
              onClick={resetUI}
              className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Reset UI
            </button>
          </header>

          <main className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto h-full">
              {activeTab === "profile" && <ProfilePage />}
              {activeTab === "department" && <DepartmentPage />}
            </div>
          </main>
        </div>

        {isChatOpen && (
          <div className="fixed bottom-24 right-6 w-100 h-150 bg-zinc-900 border border-zinc-700/50 rounded-xl shadow-2xl flex flex-col overflow-hidden z-50 animate-in slide-in-from-bottom-5 fade-in duration-200">
            <div className="flex justify-between items-center px-4 py-3 border-b border-zinc-800 bg-zinc-950/50">
              <h3 className="text-sm font-semibold tracking-widest uppercase text-zinc-300">
                Seamless Agent
              </h3>
              <button
                onClick={() => setIsChatOpen(false)}
                className="text-zinc-400 hover:text-white transition-colors p-1"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-hidden relative">
              <ChatPage onSend={sendMessage} />
            </div>
          </div>
        )}

        {/* 4. The Floating Action Button (FAB) */}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className={`fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center text-zinc-950 shadow-lg transition-all duration-200 z-50 ${isChatOpen
            ? "bg-zinc-700 hover:bg-zinc-600 text-white"
            : "bg-emerald-500 hover:bg-emerald-400 hover:scale-105"
            }`}
        >
          {isChatOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>

      </div>
    </ThemeWrapper>
  );
}