import type { YupRuleType } from "@/hooks/useHookFormYup";
import type { LabelValue } from "@/types";

export type ChannelStatusType =
  | "CONNECTED" // 정상 연결
  | "DISCONNECTED" // 연결 끊김
  | "ERROR" // 인증 실패, 프로토콜 오류 등
  | "DISABLED"; // 사용자에 의해 수집 중지(isisActive - false)

export type DeviceStatusType =
  | "OK" // 모든 태그 정상 수집
  | "WARNING" // 일부 태그 실패
  | "ERROR" // 모든 태그 실패
  | "UNKNOWN" // Channel 문제로 판단 불가
  | "DISABLED"; // 사용자에 의해 수집 중지

export type TagStatusType =
  | "OK" // 정상 수집
  | "ERROR" // 수집 오류
  | "UNKNOWN"; // 상위(Device/Tag)문제로 판단 불가

export interface ChannelDeviceListData {
  items: {
    id: string;
    name: string;
    status: ChannelStatusType;
    isActive: boolean;
    totalTagCount: number;
    deviceCount: number;
    protocol: string;
    protocolId: string;
    devices: {
      id: string;
      name: string;
      status: DeviceStatusType;
    }[];
  }[];
  totalCount: number;
  page: number;
  size: number;
}

export interface ChannelDetailData {
  id: string;
  name: string;
  status: ChannelStatusType;
  isActive: boolean;
  description: string;
  totalTagCount: number;
  deviceCount: number;
  protocol: string;
  protocolId: string;
  connectInfo: {
    [key: string]: string | number;
  };
  deviceStatusCount: {
    name: string;
    value: number;
  }[];

  dataSourcePlugin: {
    id: string;
    name: string;
  };
  dataSavePlugin: {
    id: string;
    name: string;
  };
}

export interface DeviceDetailData {
  id: string;
  name: string;
  status: DeviceStatusType;
  isActive: boolean;
  tagCount: number;
  description: string;
}

export interface DeviceTagListData {
  items: TagDetailData[];
  totalCount: number;
  page: number;
  size: number;
}
export interface TagDetailData {
  id: string;
  name: string;
  status: TagStatusType;
  address: number;
  type: string;
  scale?: string;
  unit: string;
  description: string;
  createdAt: string;
  value: number;
  semanticId: string;
}
export interface LogListData {
  items: LogDetailData[];
  totalCount: number;
  page: number;
  size: number;
}
export interface LogDetailData {
  id: string;
  time: string;
  level: string;
  source: string;
  message: string;
}

export interface PluginListData {
  items: PluginListDataItem[];
  totalCount: number;
  page: number;
  size: number;
}
export interface PluginListDataItem {
  id: string;
  name: string;
  description: string;
  version: string;
  isActive: boolean;
  filePath: string;
  createdAt: string;
}

export interface PluginDetailData {
  id: string;
  name: string;
  description: string;
  version: string;
  isActive: boolean;
  filePath: string;
  createdAt: string;
  channels: {
    id: string;
    name: string;
    description: string;
  }[];
}
export interface ProtocolRequiredFieldsData {
  id: string;
  name: string;
  requiredFields: {
    label: string;
    key: string;
    rule: YupRuleType;
    options?: LabelValue[];
  }[];
}

export interface CalculationTagListData {
  items: CalculationTagData[];
  totalCount: number;
  page: number;
  size: number;
}
export interface CalculationTagData {
  id: string;
  name: string;
  description: string;
  expression: string;
  createdAt: string;
  updatedAt: string;
  status: string;
  unit: string;
  type: string;
  isActive: boolean;
  semanticId: string;
}

export interface HeatmapData {
  name: string;
  status: ChannelStatusType;
  id: string;
  devices: {
    id: string;
    name: string;
    status: DeviceStatusType;
  }[];
}

export interface HeatmapListData {
  items: HeatmapData[];
  totalCount: number;
  page: number;
  size: number;
}
export interface ChannelListData {
  items: { id: string; name: string }[];
  totalCount: number;
  page: number;
  size: number;
}
export interface DeviceListData {
  items: { id: string; name: string }[];
  totalCount: number;
  page: number;
  size: number;
  name: string;
}
export interface TagListData {
  items: { id: string; name: string }[];
  totalCount: number;
  page: number;
  size: number;
}
