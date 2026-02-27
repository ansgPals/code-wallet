import Button from "@/components/commons/Button";
import { columnBoxStyles } from "@/styles/modules";
import styled from "@emotion/styled";
import { FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import useHookFormYup, {
  type formData,
  type yupFieldConfig,
} from "@/hooks/useHookFormYup";
import FormFileds from "@/components/commons/form/FormFileds";
import { useToast } from "@/hooks";

const fields = [
  { label: "태그명", key: "name", rule: "string" },

  { label: "주소", key: "address", rule: "string" },
  { label: "스케일", key: "scale", rule: "string" },
  {
    label: "타입",
    key: "type",
    rule: "dropdown",
    options: [
      { label: "INT", value: "INT" },
      { label: "FLOAT", value: "FLOAT" },
      { label: "DOUBLE", value: "DOUBLE" },
      { label: "STRING", value: "STRING" },
      { label: "BOOLEAN", value: "BOOLEAN" },
      { label: "DATE", value: "DATE" },
      { label: "TIME", value: "TIME" },
      { label: "DATETIME", value: "DATETIME" },
    ],
  },
  { label: "단위", key: "unit", rule: "string", isOptional: true },
  { label: "시멘틱ID", key: "semanticId", rule: "string", isOptional: true },
  {
    label: "설명",
    key: "description",
    rule: "string",
    isOptional: true,
  },
];

export default function ReactHookFormPage() {
  const toast = useToast();

  const { schema, defaultValues } = useHookFormYup(
    (fields as yupFieldConfig[]) ?? []
  );

  const contextYupForm = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      ...defaultValues,
    },
    mode: "onChange",
  });

  const { control } = contextYupForm;
  //   const { isDirty } = contextYupForm.formState;

  const onSubmit = (data: formData) => {
    console.log(data);
    toast.success(`React Hook Form 제출되었습니다.`);
  };

  //   contextYupForm.reset({
  //     name: "",
  //     address: "",
  //     scale: "",
  //     unit: "",
  //     semanticId: "",
  //     description: "",
  //     type: "",
  //   });

  // contextYupForm.clearErrors();

  return (
    <>
      <StyledCreateTagModalWrapper>
        <FormProvider {...contextYupForm}>
          <form
            id="create-tag-form"
            onSubmit={contextYupForm.handleSubmit(onSubmit)}
          >
            <FormFileds fields={fields as yupFieldConfig[]} control={control} />
            <Button
              variant="filled"
              size="medium"
              color="primary"
              type="submit"
              form="create-tag-form"
            >
              Submit
            </Button>
          </form>
        </FormProvider>
      </StyledCreateTagModalWrapper>
    </>
  );
}

const StyledCreateTagModalWrapper = styled.div`
  ${columnBoxStyles};
  position: relative;
  width: 50rem;
  border-radius: 1rem;
  min-height: 50rem;
  > form {
    ${columnBoxStyles};
    row-gap: 1.5rem;
  }
`;
