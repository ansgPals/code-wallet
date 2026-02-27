import InputForm from "@/components/commons/form/InputForm";
import { DatePicker } from "@/components/commons/DatePicker";
import DropdownForm from "@/components/commons/form/DropdownForm";
import { Controller, type Control, type FieldValues } from "react-hook-form";
import type { yupFieldConfig } from "@/hooks/useHookFormYup";
import { normalBoxStyles } from "@/styles/modules";
import styled from "@emotion/styled";
import Button from "@/components/commons/Button";

interface FormFiledsProps {
  fields: yupFieldConfig[];
  control: Control<FieldValues>;
}
export default function FormFileds(props: FormFiledsProps) {
  const { fields, control } = props;

  const renderField = (field: yupFieldConfig) => {
    if (field.rule === "dropdown") {
      return (
        <DropdownForm
          key={field.key}
          control={control}
          name={field.key}
          label={field.label}
          placeholder={`${field.label}을(를) 선택해주세요.`}
          options={(field.options ?? []).map((opt) => ({
            label: opt.label,
            value: opt.value,
          }))}
          isRequired={field.isOptional ? false : true}
        />
      );
    }

    if (field.rule === "date") {
      return (
        <Controller
          key={field.key}
          control={control}
          name={field.key}
          render={({ field: f, fieldState }) => (
            <DatePicker.SinglePicker
              label={field.label}
              placeholder="날짜 선택"
              value={f.value ?? ""}
              onChange={f.onChange}
              isRequired={field.isOptional ? false : true}
              isError={!!fieldState.error}
              helperText={{
                text: fieldState.error?.message ?? "",
                icon: "alert",
                color: fieldState.error ? "error" : "neturals",
              }}
            />
          )}
        />
      );
    }
    return (
      <InputForm
        key={field.key}
        control={control}
        name={field.key}
        readOnly={field.withButton?.onClick ? true : false}
        onClick={
          field.withButton?.onClick
            ? () => field.withButton?.onClick()
            : undefined
        }
        label={field.label}
        placeholder={`${field.label}을(를) 입력해주세요.`}
        isRequired={field.isOptional ? false : true}
      />
    );
  };

  return (
    <>
      {fields.map((field) => (
        <StyledFormFileds key={field.key}>
          {renderField(field)}
          {field.withButton && (
            <Button
              variant="filled"
              size="medium"
              color="primary"
              type="button"
              onClick={field.withButton.onClick}
            >
              {field.withButton.label}
            </Button>
          )}
        </StyledFormFileds>
      ))}
    </>
  );
}

const StyledFormFileds = styled.div`
  ${normalBoxStyles};
  align-items: flex-start;
  width: 100%;
  gap: 1rem;
  > button {
    width: fit-content;
    min-width: fit-content;
    margin-top: 2.3rem;
  }
`;
