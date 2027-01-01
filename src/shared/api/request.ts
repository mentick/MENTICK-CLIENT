import type { AxiosRequestConfig, AxiosResponse } from 'axios';

import type { ApiResponse } from './api-response';
import { axiosInstance } from './axios-instance';

export const request = async <TData, TBody = unknown>(
  config: AxiosRequestConfig<TBody>,
): Promise<TData> => {
  const baseURL = config.baseURL ?? axiosInstance.defaults.baseURL;

  if (!baseURL?.trim()) {
    throw new Error('VITE_API_BASE_URL을 설정해 주세요.');
  }

  const { data: body } = await axiosInstance.request<
    ApiResponse<TData>,
    AxiosResponse<ApiResponse<TData>, TBody>,
    TBody
  >(config);

  return body.data;
};
