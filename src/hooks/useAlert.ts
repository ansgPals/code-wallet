import { useAlertStore } from "@/store/alertStore";

export const useAlert = () => {
  const { setAlert } = useAlertStore();

  const primary = (title: string, message: string) => {
    setAlert({ title: title || "알림", message, color: "primary" });
  };

  const secondary = (title: string, message: string) => {
    setAlert({ title: title || "알림", message, color: "secondary" });
  };

  const error = (title: string, message: string) => {
    setAlert({ title: title || "알림", message, color: "error" });
  };

  return { primary, secondary, error } as const;
};
