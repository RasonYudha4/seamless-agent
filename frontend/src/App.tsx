import { useWebSocket } from "./hooks/useWebSocket";
import ThemeWrapper from "./components/ThemeWrapper";
import { useUIStore } from "./store/uiStore";
import ChatPage from "./pages/chat/page";
import { useState } from "react";
import { Sidebar } from "./components/SideBar";
import ProfilePage from "./pages/profile/page";
import DepartmentPage from "./pages/department/page";

export default function App() {
  const { sendMessage } = useWebSocket();
  const { resetUI } = useUIStore();

  const [activeTab, setActiveTab] = useState("chat");

  return (
    <ThemeWrapper>
      <div className="flex h-screen w-full bg-zinc-950 overflow-hidden">

        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="flex flex-col flex-1 min-w-0">
          <header className="flex items-center justify-end px-6 py-4 border-b border-zinc-700/50 h-17.25">
            <button
              onClick={resetUI}
              className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Reset UI
            </button>
          </header>

          <main className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto h-full">
              {activeTab === "chat" && <ChatPage onSend={sendMessage} />}
              {activeTab === "profile" && <ProfilePage />}
              {activeTab === "department" && <DepartmentPage />}
            </div>
          </main>
        </div>

      </div>
    </ThemeWrapper>
  );
}