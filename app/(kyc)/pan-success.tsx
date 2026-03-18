import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { SuccessIcon } from '@/components/common/SuccessIcon';
import { useAuthStore } from '@/store/authStore';
import { useKYCStore } from '@/store/kycStore';
import { submitKYCCompletion } from '@/services/kycService';

export default function PANSuccessScreen() {
  const [showButton, setShowButton] = useState(false);
  const buttonOpacity = useSharedValue(0);

  const setKYCCompleted = useKYCStore((s) => s.setKYCCompleted);
  const setKYCComplete = useAuthStore((s) => s.setKYCComplete);
  const userId = useAuthStore((s) => s.user?.id ?? 'usr_001');

  const buttonAnimStyle = useAnimatedStyle(() => ({
    opacity: buttonOpacity.value,
  }));

  const handleAnimationComplete = () => {
    setShowButton(true);
    buttonOpacity.value = withDelay(100, withTiming(1, { duration: 400 }));
  };

  const handleContinue = async () => {
    setKYCCompleted(true);
    await setKYCComplete(true);
    await submitKYCCompletion(userId);
    router.replace('/(main)/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack />

      <View style={styles.content}>
        <SuccessIcon size={100} onAnimationComplete={handleAnimationComplete} />

        <Text style={styles.title}>PAN verified successfully</Text>
        <Text style={styles.subtitle}>
          Your identity has been confirmed. You can now continue with the application.
        </Text>

        {/* KYC info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Status</Text>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Verified</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>KYC Level</Text>
            <Text style={styles.infoValue}>Basic — PAN Verified</Text>
          </View>
        </View>
      </View>

      <Animated.View style={[styles.footer, buttonAnimStyle]}>
        {showButton && (
          <Button title="Continue to App" onPress={handleContinue} />
        )}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.lg,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  infoCard: {
    width: '100%',
    backgroundColor: Colors.backgroundLight,
    borderRadius: 12,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  infoLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  infoValue: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.successLight,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  },
  statusText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: Colors.success,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.xs,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
  },
});
