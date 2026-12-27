export const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'CrickPulse';
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';
export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL ?? window.location.origin;

export const STORAGE_KEYS = {
  AUTH_TOKEN: 'crickpulse.auth.token',
} as const;
