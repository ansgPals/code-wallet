import { useConfirmStore } from "@/store/confirmStore";
interface ConfirmOptions {
  cancleButtonText?: string;
  confirmButtonText?: string;
}
export const useConfirm = () => {
  const { setConfirm } = useConfirmStore();
  const defaultOptions: ConfirmOptions = {
    cancleButtonText: "취소",
    confirmButtonText: "확인",
  };

  const primary = (
    title: string,
    message: string,
    options: ConfirmOptions = defaultOptions
  ) => {
    return new Promise((resolve, reject) => {
      setConfirm({
        title: title || "확인",
        message,
        color: "primary",
        cancleButtonText: options.cancleButtonText,
        confirmButtonText: options.confirmButtonText,
        resolve,
        reject,
      });
    });
  };

  const secondary = (
    title: string,
    message: string,
    options: ConfirmOptions = defaultOptions
  ) => {
    return new Promise((resolve, reject) => {
      setConfirm({
        title: title || "확인",
        message,
        color: "secondary",
        cancleButtonText: options.cancleButtonText,
        confirmButtonText: options.confirmButtonText,
        resolve,
        reject,
      });
    });
  };

  const error = (
    title: string,
    message: string,
    options: ConfirmOptions = defaultOptions
  ) => {
    return new Promise((resolve, reject) => {
      setConfirm({
        title: title || "확인",
        message,
        color: "error",
        cancleButtonText: options.cancleButtonText,
        confirmButtonText: options.confirmButtonText,
        resolve,
        reject,
      });
    });
  };

  return { primary, secondary, error } as const;
};
