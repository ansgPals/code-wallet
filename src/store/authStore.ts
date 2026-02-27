import Cookies from "js-cookie";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { AUTH_TOKEN } from "@/constants";
import type { AuthState, User } from "@/types";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      isLoading: false,
      login: (user: User) => {
        Cookies.set(AUTH_TOKEN, "valid-token");
        Cookies.set("isLoggedIn", "true");
        set({
          user,
          isLoggedIn: true,
          isLoading: false,
        });
      },
      logout: () => {
        Cookies.remove(AUTH_TOKEN);
        Cookies.remove("isLoggedIn");
        set({
          user: null,
          isLoggedIn: false,
          isLoading: false,
        });
      },
      setLoading: (loading: boolean) =>
        set({
          isLoading: loading,
        }),
      checkAuth: () => {
        const hasToken = Cookies.get(AUTH_TOKEN);
        const isLoggedIn = Cookies.get("isLoggedIn");
        if (hasToken && isLoggedIn) {
          set({ isLoggedIn: true });
        }
      },
    }),
    {
      name: "auth-store",
      partialize: (state) => ({
        user: state.user,
        isLoggedIn: state.isLoggedIn,
      }),
      skipHydration: true, // SSR hydration skip
    }
  )
);
