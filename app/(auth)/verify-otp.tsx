import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { OTPInput } from '@/components/common/OTPInput';
import { useOTPTimer } from '@/hooks/useOTPTimer';
import { formatCountdown, maskPhone } from '@/utils/formatters';
import { verifyOTP, sendOTP } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';
import * as SecureStore from 'expo-secure-store';
import { MOCK_OTP } from '@/utils/constants';

export default function VerifyOTPScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [attemptsLeft, setAttemptsLeft] = useState(3);

  const role = useAuthStore((s) => s.role) ?? 'customer';
  const login = useAuthStore((s) => s.login);

  const { secondsLeft, canResend, restart } = useOTPTimer();

  const handleVerify = useCallback(async (otpValue: string) => {
    if (otpValue.length !== 6 || isLoading) return;

    setIsLoading(true);
    setHasError(false);

    try {
      const result = await verifyOTP({ phone: phone ?? '', otp: otpValue });
      await login({ ...result.user, role }, result.accessToken, result.refreshToken);
      const permissionsDone = await SecureStore.getItemAsync('fuehrer_permissions_done');
      if (permissionsDone === 'true') {
        router.replace('/(kyc)/pan-details');
      } else {
        router.replace('/(auth)/permissions');
      }
    } catch {
      setHasError(true);
      setAttemptsLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          Alert.alert(
            'Too Many Attempts',
            'Please request a new OTP.',
            [{ text: 'OK', onPress: () => { setOtp(''); setAttemptsLeft(3); restart(); } }]
          );
        }
        return next;
      });
      setOtp('');
    } finally {
      setIsLoading(false);
    }
  }, [phone, isLoading, login, restart]);

  const handleResend = async () => {
    if (!canResend) return;
    try {
      await sendOTP({ phone: phone ?? '', role });
      restart();
      setOtp('');
      setHasError(false);
      setAttemptsLeft(3);
    } catch {
      Alert.alert('Error', 'Failed to resend OTP. Please try again.');
    }
  };

  const maskedPhone = phone ? maskPhone(phone) : '';

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Verify OTP</Text>
          <Text style={styles.subtitle}>
            OTP sent to +91 {maskedPhone}
          </Text>

          {/* Development hint */}
          {__DEV__ && (
            <View style={styles.devHint}>
              <Text style={styles.devHintText}>Dev: Use OTP {MOCK_OTP}</Text>
            </View>
          )}

          <View style={styles.otpSection}>
            <OTPInput
              value={otp}
              onChange={setOtp}
              onComplete={handleVerify}
              hasError={hasError}
              disabled={isLoading}
            />
          </View>

          {hasError && attemptsLeft > 0 && (
            <Text style={styles.errorText}>
              Incorrect OTP. {attemptsLeft} attempt{attemptsLeft !== 1 ? 's' : ''} remaining.
            </Text>
          )}

          <View style={styles.timerRow}>
            {canResend ? (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendActive}>Resend OTP</Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.timerText}>
                Resend OTP in {formatCountdown(secondsLeft)}
              </Text>
            )}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title={isLoading ? 'Verifying...' : 'Verify & Continue'}
            onPress={() => handleVerify(otp)}
            disabled={otp.length !== 6}
            loading={isLoading}
          />
          <TouchableOpacity 
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/(auth)/login');
              }
            }} 
            style={styles.changeNumber}
          >
            <Text style={styles.changeNumberText}>Change mobile number</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  keyboardView: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    flexGrow: 1,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  devHint: {
    backgroundColor: Colors.goldLight,
    borderRadius: 8,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
  },
  devHintText: {
    ...Typography.caption,
    color: Colors.goldDark,
    textAlign: 'center',
  },
  otpSection: {
    marginBottom: Spacing.lg,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.error,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  timerRow: {
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  timerText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  resendActive: {
    ...Typography.bodyMedium,
    color: Colors.primary,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    alignItems: 'center',
    gap: Spacing.md,
  },
  changeNumber: {
    padding: Spacing.sm,
  },
  changeNumberText: {
    ...Typography.bodyMedium,
    color: Colors.primary,
  },
});
