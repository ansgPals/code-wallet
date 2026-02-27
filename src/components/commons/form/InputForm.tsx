import { Controller, type FieldValues } from "react-hook-form";
import type { InputFieldProps } from "@/types/components/form/inputForm";
import Input from "@/components/commons/Input";

export default function InputForm<T extends FieldValues>({
  control,
  name,
  rules,
  helperText,
  ...inputProps
}: InputFieldProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        return (
          <Input
            {...inputProps}
            name={name}
            onChange={(e) =>
              field.onChange({
                ...e,
                target: { ...e.target, value: e.target.value.trim() },
              })
            }
            onBlur={field.onBlur}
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
