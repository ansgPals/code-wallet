import type Input from "@/components/commons/Input";
import {
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from "react-hook-form";

export type InputFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  rules?: RegisterOptions<T>;
} & Omit<
  React.ComponentProps<typeof Input>,
  "name" | "onChange" | "value" | "errorMessage"
>;
