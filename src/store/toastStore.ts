import { create } from "zustand";

import { type Toast, type ToastState } from "@/types";
import { v4 as uuidv4 } from "uuid";

const DEFAULT_DURATION = 10000; // 기본 10초초
const DEFAULT_POSITION = "bottom-right";
const DEFAULT_STYLE_TYPE = "standard";
const DEFAILT_TITLE = "알림";
const TRANSITION_MS = 200;

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],

  addToast: (toast) => {
    const id = `toast-${Date.now()}-${uuidv4()}`;
    const newToast: Toast = {
      message: toast.message || "",
      title: toast.title || DEFAILT_TITLE,
      type: toast.type || "success",
      id,
      duration: toast.duration ?? DEFAULT_DURATION,
      position: toast.position || DEFAULT_POSITION,
      variant: toast.variant || DEFAULT_STYLE_TYPE,
    };

    set((state) => ({
      toasts: [newToast, ...state.toasts],
    }));

    if (newToast.duration && newToast.duration > 0) {
      setTimeout(() => {
        get().closeToast(id, TRANSITION_MS);
      }, newToast.duration);
    }
  },

  closeToast: (id, delayMs = TRANSITION_MS) => {
    set((state) => ({
      toasts: state.toasts.map((t) =>
        t.id === id ? { ...t, closing: true } : t
      ),
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((toast) => toast.id !== id),
      }));
    }, delayMs);
  },

  clearToast: () => {
    set({ toasts: [] });
  },
}));
