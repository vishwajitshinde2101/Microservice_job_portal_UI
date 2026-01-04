import { apiClient } from '@/lib/axios/apiClient';
import { TokenManager } from '../utils/tokenManager';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '../types/auth.types';

export const authApi = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', data);

    // Store tokens
    TokenManager.setTokens(response.data.accessToken, response.data.refreshToken);
    TokenManager.setUserRole(response.data.user.role);

    return response.data;
  },

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<RegisterResponse>('/auth/register', data);
    return response.data;
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
    TokenManager.clearTokens();
    TokenManager.clearUserRole();
  },

  async refreshToken(): Promise<string> {
    const refreshToken = TokenManager.getRefreshToken();

    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await apiClient.post<{ accessToken: string }>('/auth/refresh', {
      refreshToken,
    });

    TokenManager.setTokens(response.data.accessToken, refreshToken);
    return response.data.accessToken;
  },
};
