import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing, BorderRadius } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { isValidPAN } from '@/utils/validators';
import { sanitizeInput, maskPAN } from '@/utils/formatters';
import { useKYCStore } from '@/store/kycStore';

export default function PANDetailsScreen() {
  const [pan, setPan] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const setPANNumber = useKYCStore((s) => s.setPANNumber);

  const handlePANChange = (text: string) => {
    const cleaned = sanitizeInput(text.toUpperCase().replace(/[^A-Z0-9]/g, ''));
    const limited = cleaned.slice(0, 10);
    setPan(limited);
    if (error) setError(null);
  };

  const handleVerify = async () => {
    const trimmed = pan.trim();
    if (!isValidPAN(trimmed)) {
      setError('Enter a valid PAN number (e.g. ABCDE1234F)');
      return;
    }

    setIsLoading(true);
    setPANNumber(trimmed);

    router.push('/(kyc)/pan-verifying');
    setIsLoading(false);
  };

  const isValid = isValidPAN(pan);

  // Show masked PAN when not focused and has valid entry
  const displayValue = !isFocused && pan.length === 10 ? maskPAN(pan) : pan;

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
          <Text style={styles.title}>PAN Details</Text>
          <Text style={styles.subtitle}>Required to check your loan eligibility</Text>

          <View style={styles.inputSection}>
            <Text style={styles.label}>PAN NUMBER</Text>
            <TextInput
              style={[
                styles.input,
                isFocused && styles.inputFocused,
                error && styles.inputError,
                !isFocused && pan.length === 10 && styles.inputMasked,
              ]}
              placeholder="ABCDE1234F"
              placeholderTextColor={Colors.textDisabled}
              value={displayValue}
              onChangeText={handlePANChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              autoCapitalize="characters"
              autoCorrect={false}
              maxLength={10}
              keyboardType="default"
              secureTextEntry={false}
            />
            {error && <Text style={styles.errorText}>{error}</Text>}
          </View>

          <View style={styles.noteRow}>
            <View style={styles.blueDot} />
            <Text style={styles.noteText}>
              PAN is required as per regulatory guidelines
            </Text>
          </View>

          {/* What is PAN card info */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Why do we need your PAN?</Text>
            <Text style={styles.infoText}>
              PAN is a mandatory requirement by the Reserve Bank of India for all loan
              applications. It helps us verify your identity and assess your creditworthiness
              securely.
            </Text>
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title="Verify PAN"
            onPress={handleVerify}
            disabled={!isValid}
            loading={isLoading}
          />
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
    marginBottom: Spacing.md,
  },
  label: {
    ...Typography.label,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  input: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    height: 52,
    paddingHorizontal: Spacing.md,
    fontFamily: 'Inter_500Medium',
    fontSize: 18,
    color: Colors.textPrimary,
    letterSpacing: 2,
    backgroundColor: Colors.background,
  },
  inputFocused: {
    borderColor: Colors.primary,
  },
  inputError: {
    borderColor: Colors.error,
    backgroundColor: Colors.errorLight,
  },
  inputMasked: {
    color: Colors.textSecondary,
    letterSpacing: 3,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.error,
    marginTop: Spacing.xs,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xl,
    marginTop: Spacing.sm,
  },
  blueDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  noteText: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  infoCard: {
    backgroundColor: Colors.primaryLight,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
  },
  infoTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },
  infoText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});

