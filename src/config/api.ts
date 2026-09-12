const DEFAULT_API_BASE_URL = 'https://dummyjson.com';

export function getApiBaseUrl(): string {
  return process.env.API_BASE_URL ?? DEFAULT_API_BASE_URL;
}
