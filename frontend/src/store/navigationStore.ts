import { create } from "zustand";

interface NavigationStore {
    activeTab: string;
    focusItem: string | null; 
    navigate: (tab: string, focusId?: string | null) => void;
    clearFocus: () => void;
}

export const useNavigationStore = create<NavigationStore>((set) => ({
    activeTab: "profile",
    focusItem: null,
    navigate: (tab, focusId = null) => 
        set({ activeTab: tab, focusItem: focusId }),
    clearFocus: () => 
        set({ focusItem: null }),
}));