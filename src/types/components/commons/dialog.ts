import type { Alert } from "@/store/alertStore";
import type { Confirm } from "@/store/confirmStore";

export type DialogColor = "primary" | "secondary" | "error";

interface DialogBaseProps {
  title: string;
  message: string;
  color: DialogColor;
  onClose: () => void;
  cancelButtonText?: string;
  confirmButtonText?: string;
  isConfirm?: boolean;
}

interface DialogAlertProps extends DialogBaseProps {
  onConfirm?: never;
  onCancel?: never;
}

interface DialogConfirmProps extends DialogBaseProps {
  onConfirm: () => void;
  onCancel: () => void;
}
export interface ConfirmProps {
  confirm: Confirm;
  onConfirm: () => void;
  onCancel: () => void;
}

export interface AlertProps {
  alert: Alert;
  onClose: () => void;
}
export type DialogProps = DialogAlertProps | DialogConfirmProps;
