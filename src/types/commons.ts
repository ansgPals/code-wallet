import type { JSX } from "react";

export interface Name {
  name: string;
}
export interface Value {
  value: string;
}
export interface Label {
  label: string;
}
export interface NameValue extends Name, Value {}

export interface LabelValue extends Label, Value {}
export interface StringObject {
  [key: string]: string;
}

export interface Children {
  children: JSX.Element | JSX.Element[];
}
export interface UpdateQuery {
  page?: number;
  size?: number;
  keyword?: string;
  sortBy?: string;
  order?: string;
  channelStatus?: string;
}
export type UpdateSearchParamsType = Partial<UpdateQuery>;
