import type React from "react";
import type { Ref } from "react";
export interface InputProps {
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  value: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyUp?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
  width?: string;
  unit?: string;
  isError?: boolean;
  isRequired?: boolean;
  helperText?: {
    text: string;
    icon: HelperTextIcon;
    color: HelperTextColor;
  };
  maxLength?: number;
  name?: string;
  type?: string;
  readOnly?: boolean;
  onClick?: (e: React.MouseEvent<HTMLInputElement>) => void;
  wrapperRef?: Ref<HTMLDivElement> | undefined;
  icon?: React.ReactNode;
}

export type HelperTextColor = "neturals" | "error" | "primary";
export type HelperTextIcon = "alert" | "check" | "alert-filled";
