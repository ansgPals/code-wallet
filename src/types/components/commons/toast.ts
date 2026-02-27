export interface ToastProps {
  toast: Toast;
  title: string;
  onClose: (id: string) => void;
  position: ToastPosition;
  variant: ToastVariant;
}

export interface Toast {
  id: string;
  message: string;
  title: string;
  type: ToastType;
  duration: number;
  position: ToastPosition;
  variant: ToastVariant;
  closing?: boolean;
}

export interface ToastState {
  toasts: Toast[];
  addToast: (toast: Partial<Toast>) => void;
  closeToast: (id: string, delayMs?: number) => void;
  clearToast: () => void;
}

export type ToastType = "error" | "warning" | "success" | "info";

export type ToastPosition =
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastVariant = "standard" | "filled" | "outlined";
