import { useToastStore } from "@/store/toastStore";
import type { ToastPosition, ToastVariant } from "@/types";
interface ToastOptions {
  duration?: number;
  position?: ToastPosition;
  variant?: ToastVariant;
  title?: string;
}
export const useToast = () => {
  const { addToast, clearToast } = useToastStore();

  const error = (message: string, options?: ToastOptions) => {
    addToast({
      message,
      type: "error",
      duration: options?.duration,
      position: options?.position,
      variant: options?.variant,
      title: options?.title,
    });
  };

  const warning = (message: string, options?: ToastOptions) => {
    addToast({
      message,
      type: "warning",
      duration: options?.duration,
      position: options?.position,
      variant: options?.variant,
      title: options?.title,
    });
  };

  const success = (message: string, options?: ToastOptions) => {
    addToast({
      message,
      type: "success",
      duration: options?.duration,
      position: options?.position,
      variant: options?.variant,
      title: options?.title,
    });
  };

  const info = (message: string, options?: ToastOptions) => {
    addToast({
      message,
      type: "info",
      duration: options?.duration,
      position: options?.position,
      variant: options?.variant,
      title: options?.title,
    });
  };
  return {
    error,
    warning,
    success,
    info,
    clearToast,
  };
};
