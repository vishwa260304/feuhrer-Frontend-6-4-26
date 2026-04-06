import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';
import { useLoanStore } from '@/store/loanStore';
import { formatCurrency, formatDate } from '@/utils/formatters';
import type { LoanType } from '@/types/loan.types';

const LOAN_TYPE_LABELS: Record<LoanType, string> = {
  consumer_durable: 'Consumer Durable Loan',
  affordable_housing: 'Affordable Housing Loan',
  business_loan: 'Business Loan',
  gold_loan: 'Gold Loan',
};

export default function LoansScreen() {
  const activeLoans = useLoanStore((s) => s.activeLoans);

  const loanProducts = [
    {
      id: 'consumer_durable',
      title: 'Consumer Durable Loan',
      description: 'Finance electronics, appliances, and more.',
      rate: 'From 9% p.a.',
      icon: 'phone-portrait' as const,
      route: '/(main)/apply/consumer-durable',
    },
    {
      id: 'affordable_housing',
      title: 'Affordable Housing Loan',
      description: 'Long-term home financing with PMAY benefits.',
      rate: 'From 8.40% p.a.',
      icon: 'home' as const,
      route: '/(main)/apply/affordable-housing',
    },
    {
      id: 'business_loan',
      title: 'Business Loan',
      description: 'Growth capital for MSMEs, no collateral required.',
      rate: 'From 9% p.a.',
      icon: 'briefcase' as const,
      route: '/(main)/apply/business-loan',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Loans</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {activeLoans.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Loans</Text>
            {activeLoans.map((loan) => (
              <TouchableOpacity
                key={loan.id}
                style={styles.loanCard}
                onPress={() => router.push(`/(main)/loan-detail/${loan.id}`)}
              >
                <View style={styles.loanCardHeader}>
                  <View>
                    <Text style={styles.loanType}>{LOAN_TYPE_LABELS[loan.type]}</Text>
                    <Text style={styles.loanId}>#{loan.id.toUpperCase()}</Text>
                  </View>
                  <View style={styles.statusBadge}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>Active</Text>
                  </View>
                </View>
                <View style={styles.loanDetails}>
                  <View style={styles.loanDetail}>
                    <Text style={styles.detailLabel}>EMI</Text>
                    <Text style={styles.detailValue}>{formatCurrency(loan.emi)}/mo</Text>
                  </View>
                  <View style={styles.loanDetail}>
                    <Text style={styles.detailLabel}>Outstanding</Text>
                    <Text style={styles.detailValue}>{formatCurrency(loan.outstandingAmount, { compact: true })}</Text>
                  </View>
                  <View style={styles.loanDetail}>
                    <Text style={styles.detailLabel}>Next Due</Text>
                    <Text style={styles.detailValue}>{formatDate(loan.nextDueDate)}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Apply for a Loan</Text>
          {loanProducts.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={styles.productRow}
              onPress={() => router.push(product.route as Parameters<typeof router.push>[0])}
            >
              <View style={styles.productIcon}>
                <Ionicons name={product.icon} size={20} color={Colors.primary} />
              </View>
              <View style={styles.productContent}>
                <Text style={styles.productTitle}>{product.title}</Text>
                <Text style={styles.productDesc}>{product.description}</Text>
              </View>
              <View style={styles.productRate}>
                <Text style={styles.productRateText}>{product.rate}</Text>
                <Ionicons name="chevron-forward" size={14} color={Colors.textDisabled} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: Colors.textPrimary,
  },
  content: { padding: Spacing.xl },
  section: { marginBottom: Spacing.xl },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  loanCard: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadow.small,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  loanCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  loanType: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.textPrimary,
  },
  loanId: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.textSecondary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.successLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.success },
  statusText: { fontFamily: 'Inter_600SemiBold', fontSize: 11, color: Colors.success },
  loanDetails: { flexDirection: 'row', justifyContent: 'space-between' },
  loanDetail: { alignItems: 'center' },
  detailLabel: { fontFamily: 'Inter_400Regular', fontSize: 11, color: Colors.textSecondary, marginBottom: 2 },
  detailValue: { fontFamily: 'Inter_600SemiBold', fontSize: 13, color: Colors.textPrimary },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
  },
  productIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  productContent: { flex: 1 },
  productTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: Colors.textPrimary, marginBottom: 2 },
  productDesc: { fontFamily: 'Inter_400Regular', fontSize: 12, color: Colors.textSecondary },
  productRate: { alignItems: 'flex-end', gap: 2 },
  productRateText: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: Colors.primary },
});
