import axios from "axios";
import qs from "qs";

import { API_BASE_URL } from "@/constants";

export const AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: false,
  paramsSerializer: {
    serialize: (params) =>
      qs.stringify(params, {
        arrayFormat: "repeat",
        encode: true,
        skipNulls: true,
      }),
  },
});

AxiosInstance.interceptors.request.use((config) => {
  return config;
});

AxiosInstance.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(error.response)
);

export default AxiosInstance;
