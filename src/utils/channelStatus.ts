import type {
  ChannelStatusType,
  DeviceStatusType,
} from "@/types/api/mvp1/channels";
import type { Device } from "@/types/monitoring";
import type { ChannelDisplayState } from "@/types/monitoring";

const STATUS_PRIORITY: DeviceStatusType[] = [
  "ERROR",
  "UNKNOWN",
  "WARNING",
  "OK",
];

export const calculateChannelStatus = (
  channelStatus: ChannelStatusType,
  devices: Device[]
): ChannelDisplayState => {
  if (channelStatus !== "CONNECTED") return channelStatus;
  if (devices.length === 0) return "DISCONNECTED";
  if (devices.every((device) => device.status === "DISABLED")) {
    return "DISABLED";
  }

  for (const status of STATUS_PRIORITY) {
    if (devices.some((device) => device.status === status)) {
      if (status === "ERROR") return "CONNECTED_ERROR";
      if (status === "WARNING") return "CONNECTED_WARNING";
      if (status === "UNKNOWN") return "DISCONNECTED";
      return "CONNECTED_OK";
    }
  }

  return "DISCONNECTED";
};
