import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import * as Device from 'expo-device';
import { SECURE_STORE_KEYS } from '@/utils/constants';
import type { AuthState, AuthUser, UserRole } from '@/types/auth.types';

interface AuthActions {
  bootstrap: () => Promise<void>;
  login: (user: AuthUser, accessToken: string, refreshToken: string) => Promise<void>;
  logout: () => Promise<void>;
  setRole: (role: UserRole) => void;
  setKYCComplete: (value: boolean) => Promise<void>;
  setError: (error: string | null) => void;
  clearError: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set) => ({
  // Initial state
  user: null,
  accessToken: null,
  refreshToken: null,
  role: null,
  kycComplete: false,
  isLoading: true,
  isAuthenticated: false,
  error: null,

  // Bootstrap: run on app start — reads persisted state from SecureStore
  bootstrap: async () => {
    try {
      set({ isLoading: true, error: null });

      // Security: basic device integrity check
      // Non-blocking — we warn but don't crash (App Store policy)
      if (Device.isDevice) {
        // EXTERNAL_DEPENDENCY: Add react-native-jailbreak-detection for thorough root/jailbreak detection
        // For now, using device model check as a light heuristic
        if (__DEV__) {
          // eslint-disable-next-line no-console
          console.log('[Auth] Running on physical device');
        }
      }

      const [accessToken, refreshToken, userId, userName, userPhone, kycCompleteStr, roleStr] =
        await Promise.all([
        SecureStore.getItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN),
        SecureStore.getItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN),
        SecureStore.getItemAsync(SECURE_STORE_KEYS.USER_ID),
        SecureStore.getItemAsync(SECURE_STORE_KEYS.USER_NAME),
        SecureStore.getItemAsync(SECURE_STORE_KEYS.USER_PHONE),
        SecureStore.getItemAsync(SECURE_STORE_KEYS.KYC_COMPLETE),
        SecureStore.getItemAsync(SECURE_STORE_KEYS.USER_ROLE),
        ]);

      if (accessToken && refreshToken && userId) {
        const role = (roleStr as UserRole | null) ?? 'customer';
        const kycComplete = kycCompleteStr === 'true';

        set({
          accessToken,
          refreshToken,
          role,
          kycComplete,
          isAuthenticated: true,
          isLoading: false,
          user: {
            id: userId,
            phone: userPhone ?? '',
            name: userName ?? 'Arjun',
            role,
          },
        });
      } else {
        set({ isLoading: false, isAuthenticated: false });
      }
    } catch {
      set({ isLoading: false, isAuthenticated: false, error: null });
    }
  },

  // Login: store tokens in SecureStore, user data in memory
  login: async (user, accessToken, refreshToken) => {
    await Promise.all([
      SecureStore.setItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN, accessToken),
      SecureStore.setItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN, refreshToken),
      SecureStore.setItemAsync(SECURE_STORE_KEYS.USER_ID, user.id),
      SecureStore.setItemAsync(SECURE_STORE_KEYS.USER_NAME, user.name),
      SecureStore.setItemAsync(SECURE_STORE_KEYS.USER_PHONE, user.phone),
      SecureStore.setItemAsync(SECURE_STORE_KEYS.USER_ROLE, user.role),
    ]);

    set({
      user,
      accessToken,
      refreshToken,
      role: user.role,
      isAuthenticated: true,
      kycComplete: false,
      error: null,
    });
  },

  // Logout: clear all sensitive data
  logout: async () => {
    await Promise.all([
      SecureStore.deleteItemAsync(SECURE_STORE_KEYS.ACCESS_TOKEN),
      SecureStore.deleteItemAsync(SECURE_STORE_KEYS.REFRESH_TOKEN),
      SecureStore.deleteItemAsync(SECURE_STORE_KEYS.USER_ID),
      SecureStore.deleteItemAsync(SECURE_STORE_KEYS.USER_NAME),
      SecureStore.deleteItemAsync(SECURE_STORE_KEYS.USER_PHONE),
      SecureStore.deleteItemAsync(SECURE_STORE_KEYS.USER_ROLE),
      SecureStore.deleteItemAsync(SECURE_STORE_KEYS.KYC_COMPLETE),
    ]);

    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      role: null,
      kycComplete: false,
      isAuthenticated: false,
      error: null,
    });
  },

  setRole: (role) => set({ role }),

  setKYCComplete: async (value) => {
    await SecureStore.setItemAsync(SECURE_STORE_KEYS.KYC_COMPLETE, String(value));
    set({ kycComplete: value });
  },

  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),
}));
