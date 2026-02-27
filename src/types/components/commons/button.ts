export interface ButtonProps {
  variant: ButtonVariant;
  size: ButtonSize;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
  color: ButtonColor;
  children: React.ReactNode | string;
  width?: string;
  type?: "button" | "reset" | "submit" | undefined;
  form?: string;
}
export interface LinkProps {
  variant: ButtonVariant;
  size: ButtonSize;
  href: string;
  className?: string;
  color: ButtonColor;
  children: React.ReactNode | string;
}

export type ButtonVariant = "filled" | "outlined" | "text";
export type ButtonSize =
  | "huge"
  | "extraLarge"
  | "large"
  | "medium"
  | "small"
  | "extraSmall"
  | "tiny";
export type ButtonColor =
  | "primary"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "gray"
  | "neutrals";
