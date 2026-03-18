import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';
import { formatCurrency, formatDate } from '@/utils/formatters';
import type { Loan } from '@/types/loan.types';

interface ActiveLoanCardProps {
  loan: Loan;
  onPayEMI?: () => void;
}

const STEPS = [
  { key: 'applied', label: 'Applied' },
  { key: 'approved', label: 'Approved' },
  { key: 'repayment', label: 'Repayment' },
] as const;

export function ActiveLoanCard({ loan, onPayEMI }: ActiveLoanCardProps) {
  const currentStepIndex = STEPS.findIndex((s) => s.key === loan.applicationStatus);

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.labelText}>ACTIVE LOAN AMOUNT</Text>
          <Text style={styles.emiAmount}>{formatCurrency(loan.emi)} / month</Text>
        </View>
        <View style={styles.bankIcon}>
          <Ionicons name="business" size={22} color="rgba(255,255,255,0.8)" />
        </View>
      </View>

      {/* Progress dots */}
      <View style={styles.progressContainer}>
        {STEPS.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          const isActive = index === currentStepIndex;
          return (
            <React.Fragment key={step.key}>
              <View style={styles.stepItem}>
                <View
                  style={[
                    styles.stepDot,
                    isCompleted && styles.stepDotCompleted,
                    isActive && styles.stepDotActive,
                  ]}
                >
                  {isCompleted && (
                    <View style={styles.stepDotInner} />
                  )}
                </View>
                <Text style={[styles.stepLabel, isCompleted && styles.stepLabelActive]}>
                  {step.label}
                </Text>
              </View>
              {index < STEPS.length - 1 && (
                <View style={[styles.connector, isCompleted && index < currentStepIndex && styles.connectorActive]} />
              )}
            </React.Fragment>
          );
        })}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.dueLabelText}>Total Due Date</Text>
          <Text style={styles.dueDate}>{formatDate(loan.nextDueDate)}</Text>
        </View>
        <TouchableOpacity style={styles.payButton} onPress={onPayEMI}>
          <Text style={styles.payButtonText}>Pay EMI</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.navy,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    ...Shadow.large,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  labelText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  emiAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: Colors.textWhite,
  },
  bankIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
  },
  stepDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotCompleted: {
    borderColor: Colors.textWhite,
    backgroundColor: Colors.textWhite,
  },
  stepDotActive: {
    borderColor: Colors.textWhite,
  },
  stepDotInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.navy,
  },
  stepLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 9,
    color: 'rgba(255,255,255,0.5)',
  },
  stepLabelActive: {
    color: Colors.textWhite,
    fontFamily: 'Inter_600SemiBold',
  },
  connector: {
    flex: 1,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginBottom: 16,
  },
  connectorActive: {
    backgroundColor: Colors.textWhite,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dueLabelText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 2,
  },
  dueDate: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textWhite,
  },
  payButton: {
    backgroundColor: Colors.textWhite,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  payButtonText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    color: Colors.navy,
  },
});
