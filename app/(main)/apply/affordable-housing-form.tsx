import React, { useMemo, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { applyLoan } from '@/services/loanService';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';
import { calculateEMI, formatCurrency } from '@/utils/formatters';

const EMPLOYMENT_TYPES = ['Salaried', 'Self-Employed', 'Business'] as const;
const TENURE_OPTIONS = [5, 10, 15, 20, 25, 30] as const;

const affordableHousingSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  annualHouseholdIncome: z
    .number()
    .min(1, 'Annual household income is required')
    .max(1800000, 'Annual household income must be ₹18 Lakhs or less for PMAY'),
  employmentType: z.string().min(1, 'Employment type is required'),
  propertyLocation: z.string().min(1, 'Property location is required'),
  estimatedPropertyValue: z.number().min(1, 'Estimated property value is required'),
  loanAmountRequired: z
    .number()
    .min(500000, 'Minimum loan amount is ₹5 Lakhs')
    .max(5000000, 'Maximum loan amount is ₹50 Lakhs'),
  tenure: z.number().min(5, 'Please select a tenure'),
});

type AffordableHousingFormData = z.infer<typeof affordableHousingSchema>;

function sanitizeNumberInput(value: string) {
  return value.replace(/[^0-9]/g, '');
}

export default function AffordableHousingFormScreen() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    formState: { errors },
    handleSubmit,
    watch,
  } = useForm<AffordableHousingFormData>({
    resolver: zodResolver(affordableHousingSchema),
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      annualHouseholdIncome: 0,
      employmentType: '',
      propertyLocation: '',
      estimatedPropertyValue: 0,
      loanAmountRequired: 0,
      tenure: 0,
    },
  });

  const annualIncome = watch('annualHouseholdIncome');
  const loanAmount = watch('loanAmountRequired');
  const tenure = watch('tenure');

  const emi = useMemo(() => {
    if (!loanAmount || !tenure) return 0;
    return calculateEMI(loanAmount, 8.4, tenure * 12);
  }, [loanAmount, tenure]);

  const onSubmit = async (values: AffordableHousingFormData) => {
    setIsSubmitting(true);

    try {
      const result = await applyLoan({
        type: 'affordable_housing',
        amount: values.loanAmountRequired,
        tenure: values.tenure * 12,
        purpose: 'Home Purchase',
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

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Affordable Housing Eligibility" showBack />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Eligibility Details</Text>

          <Text style={styles.inputLabel}>Full Name</Text>
          <Controller
            control={control}
            name="fullName"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.fullName && styles.inputError]}
                value={value}
                onChangeText={onChange}
                placeholder="Enter applicant name"
                placeholderTextColor={Colors.textDisabled}
              />
            )}
          />
          {errors.fullName && <Text style={styles.errorText}>{errors.fullName.message}</Text>}

          <Text style={styles.inputLabel}>Annual Household Income</Text>
          <Controller
            control={control}
            name="annualHouseholdIncome"
            render={({ field: { onChange, value } }) => (
              <View style={[styles.amountInput, errors.annualHouseholdIncome && styles.inputError]}>
                <Text style={styles.currencySymbol}>₹</Text>
                <TextInput
                  style={styles.amountField}
                  value={value > 0 ? String(value) : ''}
                  onChangeText={(text) => onChange(Number(sanitizeNumberInput(text)) || 0)}
                  placeholder="1800000"
                  placeholderTextColor={Colors.textDisabled}
                  keyboardType="number-pad"
                />
              </View>
            )}
          />
          {errors.annualHouseholdIncome && (
            <Text style={styles.errorText}>{errors.annualHouseholdIncome.message}</Text>
          )}

          <Text style={styles.inputLabel}>Employment Type</Text>
          <Controller
            control={control}
            name="employmentType"
            render={({ field: { onChange, value } }) => (
              <View style={styles.selectorRow}>
                {EMPLOYMENT_TYPES.map((option) => {
                  const isActive = value === option;
                  return (
                    <Button
                      key={option}
                      title={option}
                      onPress={() => onChange(option)}
                      variant={isActive ? 'primary' : 'outline'}
                      fullWidth={false}
                      style={styles.selectorButton}
                    />
                  );
                })}
              </View>
            )}
          />
          {errors.employmentType && <Text style={styles.errorText}>{errors.employmentType.message}</Text>}

          <Text style={styles.inputLabel}>Property Location</Text>
          <Controller
            control={control}
            name="propertyLocation"
            render={({ field: { onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.propertyLocation && styles.inputError]}
                value={value}
                onChangeText={onChange}
                placeholder="City / Locality"
                placeholderTextColor={Colors.textDisabled}
              />
            )}
          />
          {errors.propertyLocation && (
            <Text style={styles.errorText}>{errors.propertyLocation.message}</Text>
          )}

          <Text style={styles.inputLabel}>Estimated Property Value</Text>
          <Controller
            control={control}
            name="estimatedPropertyValue"
            render={({ field: { onChange, value } }) => (
              <View style={[styles.amountInput, errors.estimatedPropertyValue && styles.inputError]}>
                <Text style={styles.currencySymbol}>₹</Text>
                <TextInput
                  style={styles.amountField}
                  value={value > 0 ? String(value) : ''}
                  onChangeText={(text) => onChange(Number(sanitizeNumberInput(text)) || 0)}
                  placeholder="3500000"
                  placeholderTextColor={Colors.textDisabled}
                  keyboardType="number-pad"
                />
              </View>
            )}
          />
          {errors.estimatedPropertyValue && (
            <Text style={styles.errorText}>{errors.estimatedPropertyValue.message}</Text>
          )}

          <Text style={styles.inputLabel}>Loan Amount Required</Text>
          <Controller
            control={control}
            name="loanAmountRequired"
            render={({ field: { onChange, value } }) => (
              <View style={[styles.amountInput, errors.loanAmountRequired && styles.inputError]}>
                <Text style={styles.currencySymbol}>₹</Text>
                <TextInput
                  style={styles.amountField}
                  value={value > 0 ? String(value) : ''}
                  onChangeText={(text) => onChange(Number(sanitizeNumberInput(text)) || 0)}
                  placeholder="500000"
                  placeholderTextColor={Colors.textDisabled}
                  keyboardType="number-pad"
                />
              </View>
            )}
          />
          {errors.loanAmountRequired && (
            <Text style={styles.errorText}>{errors.loanAmountRequired.message}</Text>
          )}

          <Text style={styles.inputLabel}>Tenure (Years)</Text>
          <Controller
            control={control}
            name="tenure"
            render={({ field: { onChange, value } }) => (
              <View style={styles.selectorRow}>
                {TENURE_OPTIONS.map((option) => {
                  const isActive = value === option;
                  return (
                    <Button
                      key={option}
                      title={`${option}`}
                      onPress={() => onChange(option)}
                      variant={isActive ? 'primary' : 'outline'}
                      fullWidth={false}
                      style={styles.tenureButton}
                    />
                  );
                })}
              </View>
            )}
          />
          {errors.tenure && <Text style={styles.errorText}>{errors.tenure.message}</Text>}
        </View>

        {annualIncome > 0 && annualIncome <= 1800000 && (
          <View style={styles.noteCard}>
            <Text style={styles.noteTitle}>PMAY Eligibility Note</Text>
            <Text style={styles.noteText}>
              This income band may qualify for PMAY-linked affordable housing benefits, subject to final eligibility checks.
            </Text>
          </View>
        )}

        <View style={styles.emiCard}>
          <Text style={styles.emiLabel}>Estimated EMI at 8.40% p.a.</Text>
          <Text style={styles.emiValue}>{formatCurrency(emi)}</Text>
          <Text style={styles.emiSubtext}>
            {tenure ? `${tenure} years (${tenure * 12} months)` : 'Select tenure to view EMI'}
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Submit Eligibility Check"
          onPress={handleSubmit(onSubmit)}
          loading={isSubmitting}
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
  selectorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  selectorButton: {
    minWidth: 120,
  },
  tenureButton: {
    minWidth: 70,
  },
  noteCard: {
    backgroundColor: Colors.goldLight,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.warning,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  noteTitle: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  noteText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  emiCard: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    padding: Spacing.lg,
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
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
