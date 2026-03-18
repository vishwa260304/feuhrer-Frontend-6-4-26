/**
 * useSecureToken — sole wrapper for expo-secure-store.
 * No other file in the project should import expo-secure-store directly.
 * This creates a single seam for future migration.
 */
import * as SecureStore from 'expo-secure-store';

export function useSecureToken() {
  async function getToken(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  }

  async function setToken(key: string, value: string): Promise<void> {
    await SecureStore.setItemAsync(key, value);
  }

  async function deleteToken(key: string): Promise<void> {
    await SecureStore.deleteItemAsync(key);
  }

  async function clearAllTokens(keys: string[]): Promise<void> {
    await Promise.all(keys.map((key) => SecureStore.deleteItemAsync(key)));
  }

  return { getToken, setToken, deleteToken, clearAllTokens };
}
