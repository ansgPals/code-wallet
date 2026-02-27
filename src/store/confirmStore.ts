import type { DialogColor } from "@/types";
import { create } from "zustand";

export interface Confirm {
  title: string;
  message: string;
  color: DialogColor;
  resolve: (value: boolean) => void;
  reject: () => void;
  cancleButtonText?: string;
  confirmButtonText?: string;
}

export interface ConfirmState {
  confirm: Confirm | null;
  setConfirm: (confirm: Confirm) => void;
  closeConfirm: () => void;
}

export const useConfirmStore = create<ConfirmState>((set) => ({
  confirm: null,
  setConfirm: (confirm: Confirm) => set({ confirm }),
  closeConfirm: () => set({ confirm: null }),
}));
