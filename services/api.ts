import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios';
import * as SecureStore from 'expo-secure-store';
import { useAuthStore } from '@/store/authStore';
import { API_BASE_URL, API_TIMEOUT, SECURE_STORE_KEYS, USE_MOCK } from '@/utils/constants';

// ─── Mock helper ────────────────────────────────────────────────────────────
export function mockDelay<T>(data: T, ms = 1500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}

// ─── Axios instance ──────────────────────────────────────────────────────────
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Guard: enforce HTTPS in production
if (!USE_MOCK && !__DEV__ && !API_BASE_URL.startsWith('https://')) {
  throw new Error('SECURITY: API_BASE_URL must use HTTPS in production');
}

// ─── Token refresh queue ─────────────────────────────────────────────────────
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

function processQueue(error: unknown, token: string | null): void {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else if (token) {
      resolve(token);
    }
  });
  failedQueue = [];
}

async function refreshAccessToken(): Promise<string> {
  const refreshToken = await SecureStore.getItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN);
  if (!refreshToken) throw new Error('No refresh token available');

  if (USE_MOCK) {
    // EXTERNAL_DEPENDENCY: Real token refresh via /auth/refresh endpoint
    const newToken = 'mock_access_token_refreshed_' + Date.now();
    await SecureStore.setItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN, newToken);
    return newToken;
  }

  const response = await axios.post<{ accessToken: string; refreshToken: string }>(
    `${API_BASE_URL}/users/refresh`,
    { refreshToken }
  );
  await SecureStore.setItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN, response.data.accessToken);
  await SecureStore.setItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN, response.data.refreshToken);
  return response.data.accessToken;
}

// ─── Request interceptor: attach Bearer token ────────────────────────────────
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await SecureStore.getItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN);
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: unknown) => Promise.reject(error)
);

// ─── Response interceptor: 401 → refresh → retry ────────────────────────────
api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error);

    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          if (originalRequest.headers) {
            (originalRequest.headers as Record<string, string>)['Authorization'] =
              `Bearer ${token}`;
          }
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newToken = await refreshAccessToken();
        processQueue(null, newToken);
        if (originalRequest.headers) {
          (originalRequest.headers as Record<string, string>)['Authorization'] =
            `Bearer ${newToken}`;
        }
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        // Force logout on refresh failure
        await SecureStore.deleteItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN);
        await SecureStore.deleteItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN);
        const { logout } = useAuthStore.getState();
        await logout();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // 403 → force logout
    if (error.response?.status === 403) {
      await SecureStore.deleteItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN);
      await SecureStore.deleteItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN);
    }

    return Promise.reject(error);
  }
);

export default api;
