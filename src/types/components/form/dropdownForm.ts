import type Dropdown from "@/components/commons/Dropdown";
import {
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from "react-hook-form";

export type DropdownFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  rules?: RegisterOptions<T>;
} & Omit<
  React.ComponentProps<typeof Dropdown>,
  "name" | "onChange" | "value" | "errorMessage"
>;
