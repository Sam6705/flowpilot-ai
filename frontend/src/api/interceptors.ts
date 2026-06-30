import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from "axios";

export function setupInterceptors(api: AxiosInstance): void {
  api.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
      // Future:
      // - Attach JWT token
      // - Add correlation ID
      // - Add tenant/workspace ID

      return config;
    },
    (error: AxiosError) => Promise.reject(error),
  );

  api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      // Future:
      // - Refresh expired tokens
      // - Handle global API errors
      // - Send errors to monitoring service

      return Promise.reject(error);
    },
  );
}