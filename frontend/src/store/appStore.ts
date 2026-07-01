import { create } from "zustand";

type Theme = "light" | "dark";

interface AppState {
  theme: Theme;
  sidebarOpen: boolean;

  setTheme: (theme: Theme) => void;
  toggleSidebar: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: "light",
  sidebarOpen: true,

  setTheme: (theme) => set({ theme }),

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),
}));