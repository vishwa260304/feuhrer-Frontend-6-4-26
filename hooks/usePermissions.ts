import { useState, useCallback } from 'react';
import { Camera } from 'expo-camera';
import * as Notifications from 'expo-notifications';
import * as LocalAuthentication from 'expo-local-authentication';
import * as Device from 'expo-device';

export interface PermissionStatus {
  camera: 'granted' | 'denied' | 'undetermined';
  notifications: 'granted' | 'denied' | 'undetermined';
  biometric: 'granted' | 'denied' | 'undetermined' | 'unavailable';
}

interface UsePermissionsResult {
  permissions: PermissionStatus;
  requestCamera: () => Promise<void>;
  requestNotifications: () => Promise<void>;
  requestBiometric: () => Promise<void>;
  requestAll: () => Promise<void>;
  isLoading: boolean;
}

export function usePermissions(): UsePermissionsResult {
  const [isLoading, setIsLoading] = useState(false);
  const [permissions, setPermissions] = useState<PermissionStatus>({
    camera: 'undetermined',
    notifications: 'undetermined',
    biometric: 'undetermined',
  });

  const requestCamera = useCallback(async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setPermissions((prev) => ({
        ...prev,
        camera: status === 'granted' ? 'granted' : 'denied',
      }));
    } catch {
      setPermissions((prev) => ({ ...prev, camera: 'denied' }));
    }
  }, []);

  const requestNotifications = useCallback(async () => {
    try {
      const { status } = await Notifications.requestPermissionsAsync();
      setPermissions((prev) => ({
        ...prev,
        notifications: status === 'granted' ? 'granted' : 'denied',
      }));
    } catch {
      setPermissions((prev) => ({ ...prev, notifications: 'denied' }));
    }
  }, []);

  const requestBiometric = useCallback(async () => {
    // Skip biometric on simulators — expo-local-authentication returns not-enrolled
    if (!Device.isDevice) {
      setPermissions((prev) => ({ ...prev, biometric: 'unavailable' }));
      return;
    }

    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        setPermissions((prev) => ({ ...prev, biometric: 'unavailable' }));
        return;
      }

      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      if (!isEnrolled) {
        setPermissions((prev) => ({ ...prev, biometric: 'denied' }));
        return;
      }

      setPermissions((prev) => ({ ...prev, biometric: 'granted' }));
    } catch {
      setPermissions((prev) => ({ ...prev, biometric: 'unavailable' }));
    }
  }, []);

  const requestAll = useCallback(async () => {
    setIsLoading(true);
    await Promise.allSettled([requestCamera(), requestNotifications(), requestBiometric()]);
    setIsLoading(false);
  }, [requestCamera, requestNotifications, requestBiometric]);

  return {
    permissions,
    requestCamera,
    requestNotifications,
    requestBiometric,
    requestAll,
    isLoading,
  };
}
