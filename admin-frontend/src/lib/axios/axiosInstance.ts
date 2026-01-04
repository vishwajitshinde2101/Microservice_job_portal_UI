import axios from 'axios';
import { config } from '@/config/env';
import { TokenManager } from '@/features/auth/utils/tokenManager';

export const axiosInstance = axios.create({
  baseURL: config.apiBaseUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Send cookies for HttpOnly token strategy
});
