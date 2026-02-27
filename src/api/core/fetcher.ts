import { useMutation, useQuery } from "@tanstack/react-query";
import type { Method } from "axios";

import { AxiosInstance } from "@/api";
import type {
  Config,
  HttpMethod,
  MutationBaseOptions,
  UseApiQueryParams,
} from "@/types";

const request = async <T>(config: Config): Promise<T> => {
  const res = await AxiosInstance.request<T>(config);
  // AxiosInstance response interceptor already returns response.data
  return res as T;
};

const method =
  (method: Method) =>
  <T>(url: string, dataOrConfig?: unknown, config?: Config) => {
    const isBodyMethod =
      method === "POST" || method === "PUT" || method === "PATCH";
    const finalConfig: Config = isBodyMethod
      ? { ...(config as Config), url, method: method, data: dataOrConfig }
      : { ...(dataOrConfig as Config), url, method: method };
    return request<T>(finalConfig);
  };

export const buildKey = (
  method: HttpMethod,
  url: string,
  params?: Record<string, unknown>
) => [method, url, params] as const;

export function useApiPost<TData = unknown, TVariables = unknown>(
  url: string,
  options?: MutationBaseOptions<TData, TVariables>
) {
  return useMutation<TData, unknown, TVariables>({
    mutationFn: (variables) => method("POST")<TData>(url, variables),
    ...(options ?? {}),
  });
}

export function useApiPut<
  TData = unknown,
  TVariables extends { body: unknown } = { body: unknown },
>(
  url: (variables: TVariables) => string,
  options?: MutationBaseOptions<TData, TVariables>
) {
  return useMutation<TData, unknown, TVariables>({
    mutationFn: (variables) =>
      method("PUT")<TData>(url(variables), variables.body),
    ...(options ?? {}),
  });
}

export function useApiDelete<TData = unknown, TVariables = string>(
  url: (variables: TVariables) => string,
  options?: MutationBaseOptions<TData, TVariables>
) {
  return useMutation<TData, unknown, TVariables>({
    mutationFn: (variables) => method("DELETE")<TData>(url(variables)),
    ...(options ?? {}),
  });
}

export function useApiQuery<TData = unknown, TSelect = TData>({
  url,
  params = {},
  enabled,
  staleTime,
  select,
  queryOptions,
}: UseApiQueryParams<TData, TSelect>) {
  const key = buildKey("GET", url, params);

  return useQuery<TData, unknown, TSelect>({
    queryKey: key,
    queryFn: () => method("GET")<TData>(url, { params }),
    enabled,
    staleTime,
    select,

    ...(queryOptions ?? {}),
  });
}
