export interface SwitchProps {
  isOn: boolean;
  onChange: (value: boolean) => void;
  size: "small" | "medium" | "large";
  name?: string;
  label?: string;
  isRequired?: boolean;
  id?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}
