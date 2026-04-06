interface SidebarProps {
    activeTab: string;
    setActiveTab: (tabId: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
    const getNavClass = (tabId: string) => `
    w-full text-left px-4 py-2 rounded-md transition-colors text-sm font-medium
    ${activeTab === tabId
            ? "bg-zinc-800 text-zinc-100"
            : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50"}
  `;

    return (
        <aside className="w-64 border-r border-zinc-700/50 flex flex-col bg-zinc-900/50">
            {/* Sidebar Brand/Header */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-zinc-700/50 h-17.25">
                <span className="text-emerald-400 text-xl">⬡</span>
                <h1 className="text-sm font-semibold tracking-widest uppercase text-zinc-300">
                    Seamless
                </h1>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 py-6 px-4 space-y-2">
                <button
                    onClick={() => setActiveTab("chat")}
                    className={getNavClass("chat")}
                >
                    Chat
                </button>
                <button
                    onClick={() => setActiveTab("profile")}
                    className={getNavClass("profile")}
                >
                    Profile
                </button>
                <button
                    onClick={() => setActiveTab("department")}
                    className={getNavClass("department")}
                >
                    Department
                </button>
            </nav>
        </aside>
    );
}