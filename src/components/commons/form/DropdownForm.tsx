import { Controller, type FieldValues } from "react-hook-form";
import Dropdown from "@/components/commons/Dropdown";
import type { DropdownFieldProps } from "@/types/components/form/dropdownForm";

export default function DropdownForm<T extends FieldValues>({
  control,
  name,
  rules,
  helperText,
  ...dropdownProps
}: DropdownFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        return (
          <Dropdown
            {...dropdownProps}
            onChange={field.onChange}
            value={field.value ?? ""}
            isError={!!fieldState.error}
            helperText={{
              text:
                (fieldState.error
                  ? fieldState.error?.message
                  : helperText?.text) ?? "",
              icon: fieldState.error ? "alert" : (helperText?.icon ?? "alert"),
              color:
                (fieldState.error ? "error" : helperText?.color) ?? "neturals",
            }}
          />
        );
      }}
    />
  );
}
