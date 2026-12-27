import type { AuthResponse, LoginInput, RegisterInput, UserProfile } from '@crickpulse/shared';
import { apiClient } from './apiClient.ts';

export const authService = {
  register: (payload: RegisterInput): Promise<AuthResponse> =>
    apiClient.post<AuthResponse>('/auth/register', payload),
  login: (payload: LoginInput): Promise<AuthResponse> =>
    apiClient.post<AuthResponse>('/auth/login', payload),
  getMe: (): Promise<UserProfile> => apiClient.get<UserProfile>('/auth/me'),
};
