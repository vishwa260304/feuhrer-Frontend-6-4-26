import React, { useMemo, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { applyLoan } from '@/services/loanService';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';
import { calculateEMI, formatCurrency } from '@/utils/formatters';
import { businessLoanSchema, type BusinessLoanFormData } from '@/utils/validators';

const STEP_TITLES = ['Business Info', 'Loan Amount', 'Confirmation'] as const;
const TENURE_OPTIONS = [12, 24, 36, 48, 60] as const;

function sanitizeNumberInput(value: string) {
  return value.replace(/[^0-9]/g, '');
}

function formatTenure(months: number) {
  return `${months} month${months === 1 ? '' : 's'}`;
}

export default function BusinessLoanFormScreen() {
  const [step, setStep] = useState(0);
  const [amountInput, setAmountInput] = useState('500000');
  const [tenure, setTenure] = useState<number>(24);
  const [amountError, setAmountError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    formState: { errors },
    getValues,
    trigger,
  } = useForm<BusinessLoanFormData>({
    resolver: zodResolver(businessLoanSchema),
    mode: 'onChange',
    defaultValues: {
      businessName: '',
      gstNumber: '',
      annualTurnover: 0,
      businessVintage: 0,
    },
  });

  const numericAmount = useMemo(() => {
    const parsed = Number.parseInt(amountInput, 10);
    return Number.isNaN(parsed) ? 0 : parsed;
  }, [amountInput]);

  const emi = useMemo(() => {
    if (numericAmount <= 0) return 0;
    return calculateEMI(numericAmount, 12, tenure);
  }, [numericAmount, tenure]);

  const handleBack = () => {
    if (step === 0) {
      router.back();
      return;
    }

    setStep((current) => current - 1);
  };

  const handleNextFromStepOne = async () => {
    const isValid = await trigger(['businessName', 'gstNumber', 'annualTurnover', 'businessVintage']);
    if (isValid) {
      setStep(1);
    }
  };

  const handleNextFromStepTwo = () => {
    if (numericAmount < 200000 || numericAmount > 5000000) {
      setAmountError('Loan amount must be between ₹2 Lakhs and ₹50 Lakhs');
      return;
    }

    setAmountError(null);
    setStep(2);
  };

  const handleSubmitApplication = async () => {
    const values = getValues();
    setIsSubmitting(true);

    try {
      const result = await applyLoan({
        type: 'business_loan',
        amount: numericAmount,
        tenure,
        purpose: values.businessName,
      });

      router.replace({
        pathname: '/(main)/apply/loan-success',
        params: { applicationId: result.applicationId },
      });
    } catch {
      Alert.alert('Error', 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const values = getValues();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Business Loan Application" showBack onBack={handleBack} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.stepCard}>
          <View style={styles.stepHeader}>
            <Text style={styles.stepTitle}>Step {step + 1} of {STEP_TITLES.length}</Text>
            <Text style={styles.stepSubtitle}>{STEP_TITLES[step]}</Text>
          </View>

          <View style={styles.stepIndicator}>
            {STEP_TITLES.map((title, index) => {
              const isCompleted = index < step;
              const isActive = index === step;

              return (
                <View key={title} style={styles.stepItem}>
                  <View
                    style={[
                      styles.stepDot,
                      isCompleted && styles.stepDotCompleted,
                      isActive && styles.stepDotActive,
                    ]}
                  />
                  <Text
                    style={[
                      styles.stepLabel,
                      (isCompleted || isActive) && styles.stepLabelActive,
                    ]}
                  >
                    {title}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {step === 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Business Information</Text>

            <Text style={styles.inputLabel}>Business Name</Text>
            <Controller
              control={control}
              name="businessName"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.businessName && styles.inputError]}
                  value={value}
                  onChangeText={onChange}
                  placeholder="Enter your business name"
                  placeholderTextColor={Colors.textDisabled}
                />
              )}
            />
            {errors.businessName && <Text style={styles.errorText}>{errors.businessName.message}</Text>}

            <Text style={styles.inputLabel}>GST Number (Optional)</Text>
            <Controller
              control={control}
              name="gstNumber"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.gstNumber && styles.inputError]}
                  value={value ?? ''}
                  onChangeText={(text) => onChange(text.toUpperCase())}
                  placeholder="22ABCDE1234F1Z5"
                  placeholderTextColor={Colors.textDisabled}
                  autoCapitalize="characters"
                />
              )}
            />
            {errors.gstNumber && <Text style={styles.errorText}>{errors.gstNumber.message}</Text>}

            <Text style={styles.inputLabel}>Annual Turnover</Text>
            <Controller
              control={control}
              name="annualTurnover"
              render={({ field: { onChange, value } }) => (
                <View style={[styles.amountInput, errors.annualTurnover && styles.inputError]}>
                  <Text style={styles.currencySymbol}>₹</Text>
                  <TextInput
                    style={styles.amountField}
                    value={value > 0 ? String(value) : ''}
                    onChangeText={(text) => onChange(Number(sanitizeNumberInput(text)) || 0)}
                    placeholder="1200000"
                    placeholderTextColor={Colors.textDisabled}
                    keyboardType="number-pad"
                  />
                </View>
              )}
            />
            {errors.annualTurnover && <Text style={styles.errorText}>{errors.annualTurnover.message}</Text>}

            <Text style={styles.inputLabel}>Business Vintage in Years</Text>
            <Controller
              control={control}
              name="businessVintage"
              render={({ field: { onChange, value } }) => (
                <TextInput
                  style={[styles.input, errors.businessVintage && styles.inputError]}
                  value={value > 0 ? String(value) : ''}
                  onChangeText={(text) => onChange(Number(sanitizeNumberInput(text)) || 0)}
                  placeholder="2"
                  placeholderTextColor={Colors.textDisabled}
                  keyboardType="number-pad"
                />
              )}
            />
            {errors.businessVintage && <Text style={styles.errorText}>{errors.businessVintage.message}</Text>}
          </View>
        )}

        {step === 1 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Loan Amount</Text>

            <Text style={styles.inputLabel}>Requested Amount</Text>
            <View style={[styles.amountInput, amountError && styles.inputError]}>
              <Text style={styles.currencySymbol}>₹</Text>
              <TextInput
                style={styles.amountField}
                value={amountInput}
                onChangeText={(text) => {
                  setAmountInput(sanitizeNumberInput(text));
                  if (amountError) setAmountError(null);
                }}
                placeholder="500000"
                placeholderTextColor={Colors.textDisabled}
                keyboardType="number-pad"
              />
            </View>
            {amountError && <Text style={styles.errorText}>{amountError}</Text>}

            <Text style={styles.inputLabel}>Select Tenure</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.pillRow}
            >
              {TENURE_OPTIONS.map((option) => {
                const isActive = option === tenure;
                return (
                  <Button
                    key={option}
                    title={`${option}M`}
                    onPress={() => setTenure(option)}
                    variant={isActive ? 'primary' : 'outline'}
                    fullWidth={false}
                    style={styles.pillButton}
                  />
                );
              })}
            </ScrollView>

            <View style={styles.emiCard}>
              <Text style={styles.emiLabel}>Estimated EMI at 12% p.a.</Text>
              <Text style={styles.emiValue}>{formatCurrency(emi)}</Text>
              <Text style={styles.emiSubtext}>for {formatTenure(tenure)}</Text>
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Confirmation</Text>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Business Name</Text>
              <Text style={styles.summaryValue}>{values.businessName}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>GST Number</Text>
              <Text style={styles.summaryValue}>{values.gstNumber || 'Not provided'}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Annual Turnover</Text>
              <Text style={styles.summaryValue}>{formatCurrency(values.annualTurnover || 0)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Business Vintage</Text>
              <Text style={styles.summaryValue}>{values.businessVintage} years</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Loan Amount</Text>
              <Text style={styles.summaryValue}>{formatCurrency(numericAmount)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Tenure</Text>
              <Text style={styles.summaryValue}>{formatTenure(tenure)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Estimated EMI</Text>
              <Text style={styles.summaryValue}>{formatCurrency(emi)}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        {step > 0 && (
          <Button
            title="Back"
            onPress={handleBack}
            variant="outline"
            fullWidth={false}
            style={styles.footerButton}
          />
        )}
        <Button
          title={step === 2 ? 'Submit Application' : 'Next'}
          onPress={
            step === 0
              ? handleNextFromStepOne
              : step === 1
                ? handleNextFromStepTwo
                : handleSubmitApplication
          }
          loading={isSubmitting}
          fullWidth={step === 0}
          style={step > 0 ? styles.footerButton : undefined}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: {
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  stepCard: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    padding: Spacing.md,
    gap: Spacing.md,
  },
  stepHeader: {
    gap: Spacing.xs,
  },
  stepTitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  stepSubtitle: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  stepItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  stepDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  stepDotCompleted: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  stepDotActive: {
    borderColor: Colors.primary,
  },
  stepLabel: {
    ...Typography.caption,
    color: Colors.textDisabled,
    textAlign: 'center',
  },
  stepLabelActive: {
    color: Colors.textPrimary,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    padding: Spacing.md,
  },
  cardTitle: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  inputLabel: {
    ...Typography.label,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.sm,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.background,
    ...Typography.body,
    color: Colors.textPrimary,
  },
  inputError: {
    borderColor: Colors.error,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.error,
    marginTop: Spacing.xs,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.background,
  },
  currencySymbol: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
    marginRight: Spacing.sm,
  },
  amountField: {
    flex: 1,
    ...Typography.body,
    color: Colors.textPrimary,
  },
  pillRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  pillButton: {
    minWidth: 76,
  },
  emiCard: {
    marginTop: Spacing.lg,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  emiLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  emiValue: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  emiSubtext: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  summaryRow: {
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.xs,
  },
  summaryLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  summaryValue: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.md,
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  footerButton: {
    flex: 1,
  },
});
