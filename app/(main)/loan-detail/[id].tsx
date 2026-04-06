import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { formatCurrency, formatDate } from '@/utils/formatters';
import { getLoanById, getEMISchedule } from '@/services/loanService';
import type { Loan, EMISchedule } from '@/types/loan.types';

export default function LoanDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [loan, setLoan] = useState<Loan | null>(null);
  const [emiSchedule, setEMISchedule] = useState<EMISchedule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [loanData, emiData] = await Promise.all([
          getLoanById(id ?? ''),
          getEMISchedule(id ?? ''),
        ]);
        setLoan(loanData);
        setEMISchedule(emiData);
      } catch {
        Alert.alert('Error', 'Could not load loan details.');
      } finally {
        setIsLoading(false);
      }
    };
    void fetchData();
  }, [id]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Loan Details" showBack />
        <View style={styles.loadingContainer}>
          <LoadingSpinner size={48} />
        </View>
      </SafeAreaView>
    );
  }

  if (!loan) {
    return (
      <SafeAreaView style={styles.container}>
        <Header title="Loan Details" showBack />
        <View style={styles.loadingContainer}>
          <Text style={styles.errorText}>Loan not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Loan Details" showBack />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Loan summary card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>LOAN ID</Text>
            <Text style={styles.summaryValue}>#{loan.id.toUpperCase()}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>AMOUNT</Text>
            <Text style={styles.summaryValue}>{formatCurrency(loan.amount)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>MONTHLY EMI</Text>
            <Text style={[styles.summaryValue, styles.emiHighlight]}>{formatCurrency(loan.emi)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>NEXT DUE DATE</Text>
            <Text style={styles.summaryValue}>{formatDate(loan.nextDueDate)}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>OUTSTANDING</Text>
            <Text style={styles.summaryValue}>{formatCurrency(loan.outstandingAmount)}</Text>
          </View>
        </View>

        {/* EMI Schedule */}
        <Text style={styles.sectionTitle}>EMI Schedule</Text>
        {emiSchedule.map((emi) => (
          <View key={emi.id} style={styles.emiRow}>
            <View style={styles.emiDateBlock}>
              <Text style={styles.emiDate}>{formatDate(emi.dueDate)}</Text>
              <View style={[styles.emiStatusDot, emi.status === 'paid' ? styles.dotPaid : emi.status === 'overdue' ? styles.dotOverdue : styles.dotPending]} />
            </View>
            <View style={styles.emiAmounts}>
              <Text style={styles.emiTotal}>{formatCurrency(emi.amount)}</Text>
              <Text style={styles.emiBreakdown}>P: {formatCurrency(emi.principal)} | I: {formatCurrency(emi.interest)}</Text>
            </View>
            <View
              style={[
                styles.statusChip,
                emi.status === 'paid' && styles.chipPaid,
                emi.status === 'overdue' && styles.chipOverdue,
              ]}
            >
              <Text
                style={[
                  styles.statusChipText,
                  emi.status === 'paid' && styles.chipPaidText,
                  emi.status === 'overdue' && styles.chipOverdueText,
                ]}
              >
                {emi.status.charAt(0).toUpperCase() + emi.status.slice(1)}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Pay EMI Now"
          onPress={() => Alert.alert('Payment', 'Redirecting to payment gateway...')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorText: { fontFamily: 'Inter_400Regular', fontSize: 14, color: Colors.textSecondary },
  content: { padding: Spacing.xl, paddingBottom: Spacing.md },
  summaryCard: {
    backgroundColor: Colors.navy,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
    ...Shadow.medium,
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  summaryLabel: { fontFamily: 'Inter_400Regular', fontSize: 11, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.5 },
  summaryValue: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: Colors.textWhite },
  emiHighlight: { fontFamily: 'Inter_700Bold', fontSize: 18, color: Colors.textWhite },
  sectionTitle: { fontFamily: 'Inter_700Bold', fontSize: 16, color: Colors.textPrimary, marginBottom: Spacing.md },
  emiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    ...Shadow.small,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  emiDateBlock: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 6 },
  emiDate: { fontFamily: 'Inter_500Medium', fontSize: 13, color: Colors.textPrimary },
  emiStatusDot: { width: 8, height: 8, borderRadius: 4 },
  dotPaid: { backgroundColor: Colors.success },
  dotOverdue: { backgroundColor: Colors.error },
  dotPending: { backgroundColor: Colors.textDisabled },
  emiAmounts: { flex: 1 },
  emiTotal: { fontFamily: 'Inter_700Bold', fontSize: 14, color: Colors.textPrimary },
  emiBreakdown: { fontFamily: 'Inter_400Regular', fontSize: 10, color: Colors.textSecondary },
  statusChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipPaid: { backgroundColor: Colors.successLight, borderColor: Colors.success },
  chipOverdue: { backgroundColor: Colors.errorLight, borderColor: Colors.error },
  statusChipText: { fontFamily: 'Inter_600SemiBold', fontSize: 10, color: Colors.textSecondary },
  chipPaidText: { color: Colors.success },
  chipOverdueText: { color: Colors.error },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
