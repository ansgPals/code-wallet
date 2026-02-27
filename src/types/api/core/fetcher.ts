import type {
  QueryKey,
  UseMutationOptions,
  UseQueryOptions,
} from "@tanstack/react-query";
import type { AxiosRequestConfig } from "axios";

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";
export type Config = AxiosRequestConfig & { skipAuth?: boolean };
export type UseApiQueryParams<TData, TSelect = TData> = {
  url: string;
  params?: Record<string, unknown>;
  enabled?: boolean;
  staleTime?: number;
  select?: (data: TData) => TSelect;
  queryOptions?: Omit<
    UseQueryOptions<TData, unknown, TSelect, QueryKey>,
    "queryKey" | "queryFn" | "select"
  >;
};
export type MutationBaseOptions<TData, TVariables> = Omit<
  UseMutationOptions<TData, unknown, TVariables, unknown>,
  "mutationFn"
>;
