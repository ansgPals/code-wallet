import { ASC, DESC } from "./names";

export const LOG_LEVEL_OPTIONS = [
  {
    label: "ALL",
    value: "ALL",
  },
  {
    label: "INFO",
    value: "INFO",
  },
  {
    label: "WARN",
    value: "WARN",
  },
  {
    label: "ERROR",
    value: "ERROR",
  },
];

export const PAGE_SIZE_OPTIONS = [
  { label: "5", value: "5" },
  { label: "10", value: "10" },
  { label: "15", value: "15" },
  { label: "20", value: "20" },
];

export const SORT_OPTIONS = [
  { label: "최신순", value: DESC },
  { label: "오래된순", value: ASC },
];

export const ACTIVE_OPTIONS = [
  { label: "ALL", value: "all" },
  { label: "활성화", value: "true" },
  { label: "비활성화", value: "false" },
];

export const DEVICE_STATUS_OPTIONS = [
  { label: "ALL", value: "all" },
  { label: "OK", value: "ok" },
  { label: "ERROR", value: "error" },
  { label: "UNKNOWN", value: "unknown" },
];
