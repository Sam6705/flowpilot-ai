import type {
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";

import { api } from "@/api/axios";

class ApiClient {
  async get<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> =
      await api.get(url, config);

    return response.data;
  }

  async post<T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> =
      await api.post(url, data, config);

    return response.data;
  }

  async put<T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> =
      await api.put(url, data, config);

    return response.data;
  }

  async patch<T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> =
      await api.patch(url, data, config);

    return response.data;
  }

  async delete<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response: AxiosResponse<T> =
      await api.delete(url, config);

    return response.data;
  }
}

export const client = new ApiClient();