import type { Dayjs } from "dayjs";
import type { HelperTextColor, HelperTextIcon } from "@/types";
import { type DateRange } from "react-day-picker";

export interface RangePickerProps {
  label?: string;
  placeholder?: string;
  value: string[];
  onChange: (value: string[]) => void;
  dateFormat?: "YYYY/MM/DD" | "YYYY-MM-DD" | "YYYY.MM.DD";
  minDate?: string;
  maxDate?: string;
  className?: string;
  name?: string;
  width?: string;
  isError?: boolean;
  isRequired?: boolean;
  helperText?: {
    text: string;
    icon: HelperTextIcon;
    color: HelperTextColor;
  };
}

export interface SinglePickerProps {
  label?: string;
  placeholder?: string;
  value: string | undefined;
  onChange: (value: string) => void;

  dateFormat?:
    | "YYYY/MM/DD"
    | "YYYY-MM-DD"
    | "YY-MM-DD"
    | "YYYY.MM.DD"
    | "YY.MM.DD"
    | "YY-MM-DD"
    | "YYYY/MM/DD HH:mm"
    | "YYYY-MM-DD HH:mm"
    | "YY-MM-DD HH:mm"
    | "YYYY.MM.DD HH:mm"
    | "YY.MM.DD HH:mm";
  maxDate?: string;
  minDate?: string;
  className?: string;
  name?: string;
  width?: string;
  isError?: boolean;
  isRequired?: boolean;
  helperText?: {
    text: string;
    icon: HelperTextIcon;
    color: HelperTextColor;
  };
  withTime?: boolean;
}

export type RangeStateType =
  | { from: Date | undefined; to: Date | undefined }
  | undefined;

export type DatePickerViewMode = "calendar" | "decade" | "year";

export interface CalendarBaseProps {
  month: Dayjs;
  onMonthChange: (month: Dayjs) => void;
  selected?: Date | DateRange;
  onSelect?: (date: Date | DateRange | undefined) => void;
  mode?: "single" | "range";
  onDayClick?: (day: Date) => void;
  maxDate?: string;
  minDate?: string;
  onViewChange?: (view: DatePickerViewMode) => void;
  hoveredDate?: Date | undefined;
  onHoveredDateChange?: (date: Date | undefined) => void;
}
