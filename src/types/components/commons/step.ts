export interface CatStepProps {
  currentStep: number;
  totalSteps: string[];
}

export interface ColumnRowStepProps {
  currentStep: number;
  totalSteps: {
    label: string;
    description?: string;
  }[];
  hasError?: boolean;
}
