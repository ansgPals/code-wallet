import type { ChannelStatusType, DeviceStatusType } from "./api/mvp1/channels";

export type ChannelDisplayState =
  | Exclude<ChannelStatusType, "CONNECTED">
  | "CONNECTED_OK"
  | "CONNECTED_WARNING"
  | "CONNECTED_ERROR";

export interface Device {
  name: string;
  status: DeviceStatusType;
}

export interface Channel {
  name: string;
  status: ChannelStatusType;
  devices: Device[];
}
