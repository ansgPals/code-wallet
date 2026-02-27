import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { ThemeMode, ThemeState } from "@/types";

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: "light",
      toggleTheme: () =>
        set((state) => ({
          mode: state.mode === "light" ? "dark" : "light",
        })),
      setTheme: (mode: ThemeMode) => set({ mode }),
    }),
    {
      name: "theme-storage", // localStorage key
    }
  )
);
