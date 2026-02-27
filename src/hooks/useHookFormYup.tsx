import * as yup from "yup";
import { IP_REGEX } from "@/constants";
import { useMemo } from "react";
import type { LabelValue } from "@/types";

export interface yupFieldConfig {
  label: string;
  key: string;
  rule: YupRuleType;
  options?: LabelValue[];
  customRule?: {
    message: string;
    test: (value: unknown) => boolean;
  };
  isOptional?: boolean;
  withButton?: {
    label: string;
    onClick: () => void;
  };
}

export type YupRuleType = "number" | "ip" | "dropdown" | "date" | "string";
export type formData = Record<string, unknown>;
const useHookFormYup = (requiredFields: yupFieldConfig[]) => {
  const defaultValues = useMemo(() => {
    return requiredFields.reduce<Record<string, string>>((acc, item) => {
      acc[item.key] = "";
      return acc;
    }, {});
  }, [requiredFields]);

  function buildDynamicSchema(fields: yupFieldConfig[]) {
    const shape: Record<string, yup.StringSchema> = {};
    for (const item of fields) {
      let schema = yup.string();

      if (item.isOptional) {
        schema = schema.optional();
      } else {
        schema = schema.required(`${item.label}을(를) 입력해주세요.`);
      }

      if (item.customRule?.message && item.customRule?.test) {
        schema = schema.test(
          "custom-rule",
          item.customRule.message,
          (value) => {
            return item.customRule?.test(value);
          }
        );
      }

      switch (item.rule) {
        case "number":
          schema = schema.matches(/^\d+$/, "숫자만 입력해주세요.");
          break;
        case "ip":
          schema = schema.matches(IP_REGEX, "올바른 IP 형식이 아닙니다.");
          break;
        case "dropdown":
          schema = schema.oneOf(
            (item.options ?? []).map((option) => option.value),
            `${item.label}을(를) 선택해주세요.`
          );
          break;
        case "date":
          schema = schema.required("날짜를 선택해주세요.");

          break;
        case "string":
        default:
          break;
      }
      shape[item.key] = schema;
    }
    return yup.object(shape);
  }

  return {
    schema: buildDynamicSchema(requiredFields),
    defaultValues,
  };
};
export default useHookFormYup;

// const createCalculationTagFields = [
//   { label: "계산태그명", key: "name", rule: "string" },
//   {
//     label: "수식",
//     key: "expression",
//     rule: "string",
//     withButton: {
//       label: "수식 작성",
//       onClick: () => {
//         handleToggles(CALCULATION_TAG_EXPRESSION_MODAL);
//       },
//     },
//   },
//   {
//     label: "타입",
//     key: "type",
//     rule: "dropdown",
//     options: [
//       { label: "INT", value: "INT" },
//       { label: "FLOAT", value: "FLOAT" },
//       { label: "DOUBLE", value: "DOUBLE" },
//       { label: "STRING", value: "STRING" },
//       { label: "BOOLEAN", value: "BOOLEAN" },
//       { label: "DATE", value: "DATE" },
//       { label: "TIME", value: "TIME" },
//       { label: "DATETIME", value: "DATETIME" },
//     ],
//   },
//   {
//     label: "단위",
//     key: "unit",
//     rule: "string",
//     isOptional: true,
//   },

//   {
//     label: "설명",
//     key: "description",
//     rule: "string",
//     isOptional: true,
//   },
// ];
