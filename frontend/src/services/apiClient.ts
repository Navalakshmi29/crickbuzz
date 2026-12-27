import type { ApiErrorResponse, ApiResponse } from '@crickpulse/shared';
import { API_BASE_URL, STORAGE_KEYS } from '../constants/app.constants.ts';
import { storage } from '../utils/storage.ts';

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(message: string, status: number, code: string) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = storage.get(STORAGE_KEYS.AUTH_TOKEN);
  const headers = new Headers(options?.headers);
  headers.set('Content-Type', 'application/json');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const payload = (await response.json()) as ApiResponse<T> | ApiErrorResponse;
  if (!response.ok || !payload.success) {
    const err = !payload.success
      ? payload.error
      : { code: 'REQUEST_FAILED', message: `Request failed (${response.status})` };
    throw new ApiClientError(err.message, response.status, err.code);
  }

  return payload.data;
}

export const apiClient = {
  get: <T>(path: string): Promise<T> => request<T>(path),
  post: <T>(path: string, body?: unknown): Promise<T> =>
    request<T>(path, {
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
};
