import type {
  ChannelStatusType,
  DeviceStatusType,
} from "@/types/api/mvp1/channels";

export type StatusColorType = DeviceStatusType | ChannelStatusType;
export const getStatusColor = (status: StatusColorType) => {
  switch (status) {
    case "OK":
      return "success500";
    case "CONNECTED":
      return "success500";
    case "WARNING":
      return "warning500";
    case "DISABLED":
      return "neutrals400";
    case "DISCONNECTED":
      return "neutrals600";
    case "ERROR":
      return "error500";
    case "UNKNOWN":
      return "gray400";
  }
  return "neutrals400";
};
