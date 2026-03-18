import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Linking,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing, BorderRadius } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { phoneSchema, PhoneFormData } from '@/utils/validators';
import { sanitizeInput } from '@/utils/formatters';
import { TERMS_URL, PRIVACY_URL } from '@/utils/constants';
import { sendOTP } from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

export default function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const role = useAuthStore((s) => s.role) ?? 'customer';

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    mode: 'onBlur',
    defaultValues: { phone: '' },
  });

  const onSubmit = async (data: PhoneFormData) => {
    setIsLoading(true);
    try {
      await sendOTP({ phone: sanitizeInput(data.phone), role });
      router.push({
        pathname: '/(auth)/verify-otp',
        params: { phone: data.phone },
      });
    } catch {
      Alert.alert('Error', 'Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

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
          <Text style={styles.title}>Login to your account</Text>
          <Text style={styles.subtitle}>
            Enter your registered mobile number to continue
          </Text>

          <View style={styles.inputSection}>
            <Text style={styles.label}>MOBILE NUMBER</Text>
            <Controller
              control={control}
              name="phone"
              render={({ field: { onChange, onBlur, value } }) => (
                <View style={[styles.inputRow, errors.phone && styles.inputRowError]}>
                  <View style={styles.prefix}>
                    <Text style={styles.prefixText}>+91</Text>
                  </View>
                  <TextInput
                    style={styles.input}
                    placeholder="Enter 10-digit number"
                    placeholderTextColor={Colors.textDisabled}
                    value={value}
                    onChangeText={(text) => onChange(sanitizeInput(text.replace(/\D/g, '')))}
                    onBlur={onBlur}
                    keyboardType="phone-pad"
                    maxLength={10}
                    textContentType="telephoneNumber"
                    autoComplete="tel"
                  />
                </View>
              )}
            />
            {errors.phone ? (
              <Text style={styles.errorText}>{errors.phone.message}</Text>
            ) : (
              <Text style={styles.hintText}>We will send an OTP to this number</Text>
            )}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title="Send OTP"
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid}
            loading={isLoading}
          />
          <Text style={styles.termsText}>
            By continuing, you agree to our{' '}
            <Text style={styles.termsLink} onPress={() => Linking.openURL(TERMS_URL)}>
              Terms
            </Text>
            {' & '}
            <Text style={styles.termsLink} onPress={() => Linking.openURL(PRIVACY_URL)}>
              Privacy Policy
            </Text>
          </Text>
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
    fontSize: 22,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  inputSection: {
    marginBottom: Spacing.lg,
  },
  label: {
    ...Typography.label,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    height: 52,
    overflow: 'hidden',
  },
  inputRowError: {
    borderColor: Colors.error,
  },
  prefix: {
    paddingHorizontal: Spacing.md,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundLight,
    borderRightWidth: 1,
    borderRightColor: Colors.border,
  },
  prefixText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  input: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    fontFamily: 'Inter_400Regular',
    fontSize: 16,
    color: Colors.textPrimary,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.error,
    marginTop: Spacing.xs,
  },
  hintText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    gap: Spacing.md,
    alignItems: 'center',
  },
  termsText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  termsLink: {
    color: Colors.primary,
    fontFamily: 'Inter_500Medium',
  },
});
