import React, { useEffect } from 'react';
import { Stack, Redirect, useSegments } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { StyleSheet } from 'react-native';
import { useAuthStore } from '@/store/authStore';
import { useLoanStore } from '@/store/loanStore';

// Keep splash screen visible until fonts + auth bootstrap complete
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const bootstrap = useAuthStore((s) => s.bootstrap);
  const isLoading = useAuthStore((s) => s.isLoading);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const kycComplete = useAuthStore((s) => s.kycComplete);
  const loadGoldLoanNotifyMe = useLoanStore((s) => s.loadGoldLoanNotifyMe);

  const segments = useSegments();

  // Bootstrap auth state from SecureStore on app start
  useEffect(() => {
    const init = async () => {
      await bootstrap();
      await loadGoldLoanNotifyMe();
    };
    void init();
  }, [bootstrap, loadGoldLoanNotifyMe]);

  // Hide splash screen once fonts + auth are ready
  useEffect(() => {
    if (fontsLoaded && !isLoading) {
      void SplashScreen.hideAsync();
    }
  }, [fontsLoaded, isLoading]);

  // Show nothing while loading (splash screen is still visible)
  if (!fontsLoaded || isLoading) {
    return null;
  }

  // Auth guard using useSegments (stable) — not usePathname (fragile)
  const inAuthGroup = segments[0] === '(auth)';
  const inKYCGroup = segments[0] === '(kyc)';
  const inMainGroup = segments[0] === '(main)';

  if (!isAuthenticated && !inAuthGroup) {
    return <Redirect href="/(auth)" />;
  }

  if (isAuthenticated && !kycComplete && !inKYCGroup) {
    return <Redirect href="/(kyc)/pan-details" />;
  }

  if (isAuthenticated && kycComplete && (inAuthGroup || inKYCGroup)) {
    return <Redirect href="/(main)/(tabs)/home" />;
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(kyc)" />
        <Stack.Screen name="(main)" />
      </Stack>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
