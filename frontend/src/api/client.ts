import axios, { AxiosInstance, AxiosResponse } from 'axios';

/**
 * Shared axios instance for all backend calls.
 * Base URL is `/api` — Vite dev server / Nginx proxies it to the backend.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: '/api',
  timeout: 10_000,
});

// Unwrap the response payload by default.
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error) => Promise.reject(error),
);
