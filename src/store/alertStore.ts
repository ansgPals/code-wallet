import type { DialogColor } from "@/types";
import { create } from "zustand";

export interface Alert {
  title: string;
  message: string;
  color: DialogColor;
}

export interface AlertState {
  alert: Alert | null;
  setAlert: (alert: Alert) => void;
  closeAlert: () => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  alert: null,
  setAlert: (alert: Alert) => set({ alert }),
  closeAlert: () => set({ alert: null }),
}));
