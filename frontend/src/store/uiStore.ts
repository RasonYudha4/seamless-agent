import { create } from "zustand";
import type { UIState } from "../types";

interface UIStore {
  ui: UIState;
  applyUIChanges: (payload: Partial<UIState>) => void;
  resetUI: () => void;
}

const DEFAULT_UI: UIState = {
  backgroundColor: "#0e0e11",
  color: "#e8e8e8",
  fontSize: "15px",
  fontFamily: "'IBM Plex Mono', monospace",
  borderRadius: "8px",
  padding: "1rem",
  layout: "default",
};

export const useUIStore = create<UIStore>((set) => ({
  ui: DEFAULT_UI,

  applyUIChanges: (payload) =>
    set((state) => ({
      ui: { ...state.ui, ...payload },
    })),

  resetUI: () => set({ ui: DEFAULT_UI }),
}));