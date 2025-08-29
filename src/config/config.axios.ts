import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

export const createAxiosInstance = (
  baseURL: string,
  config: Partial<AxiosRequestConfig> = {}
): AxiosInstance => {
  return axios.create({
    baseURL,
    timeout: 30000, // 30 seconds
    ...config,
  });
}; 