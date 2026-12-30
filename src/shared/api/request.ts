import type { AxiosRequestConfig, AxiosResponse } from "axios";

import { axiosInstance } from "./axios-instance";

export const request = async <TData, TBody = unknown>(
  config: AxiosRequestConfig<TBody>,
): Promise<TData> => {
  const { data } = await axiosInstance.request<
    TData,
    AxiosResponse<TData, TBody>,
    TBody
  >(config);

  return data;
};
