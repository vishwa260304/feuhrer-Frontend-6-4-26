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
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { applyLoan } from '@/services/loanService';
import { TENURE_OPTIONS } from '@/utils/constants';
import { calculateEMI, formatCurrency, sanitizeInput } from '@/utils/formatters';

const INTEREST_RATE = 0;
const PROCESSING_FEE = 199;

export default function ConsumerDurableLoanScreen() {
  const [amount, setAmount] = useState('50000');
  const [tenure, setTenure] = useState(12);
  const [isLoading, setIsLoading] = useState(false);

  const numericAmount = useMemo(() => {
    const parsed = parseInt(amount.replace(/,/g, ''), 10);
    return Number.isNaN(parsed) ? 0 : parsed;
  }, [amount]);

  const emi = useMemo(() => {
    if (numericAmount <= 0) return 0;
    return calculateEMI(numericAmount, INTEREST_RATE, tenure);
  }, [numericAmount, tenure]);

  const handleApply = async () => {
    if (numericAmount < 10000) {
      Alert.alert('Invalid Amount', 'Minimum loan amount is ₹10,000');
      return;
    }

    setIsLoading(true);

    try {
      const result = await applyLoan({
        type: 'consumer_durable',
        amount: numericAmount,
        tenure,
        purpose: 'Consumer Electronics',
      });

      router.replace({
        pathname: '/(main)/apply/loan-success',
        params: { applicationId: result.applicationId },
      });
    } catch {
      Alert.alert('Error', 'Failed to submit application. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    { icon: 'flash' as const, label: 'Instant Approval' },
    { icon: 'pricetag' as const, label: 'No-Cost EMI' },
    { icon: 'document-text' as const, label: 'Minimal Docs' },
  ];

  const eligibility = [
    { label: 'Age', value: '21-60 years' },
    { label: 'Income', value: 'Min. ₹15K/month' },
    { label: 'Employment', value: 'Salaried / Self-employed' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Consumer Durable Loan" showBack />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.banner}>
          <View style={styles.bannerBadge}>
            <Text style={styles.bannerBadgeText}>LIMITED TIME</Text>
          </View>
          <Text style={styles.bannerTitle}>Festive Offer: 0% Interest</Text>
          <Text style={styles.bannerSubtitle}>Upgrade to your dream device today</Text>
          <Text style={styles.bannerEmoji}>Phone • Laptop • TV</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Loan Calculator</Text>

          <Text style={styles.inputLabel}>PRODUCT PRICE</Text>
          <View style={styles.amountInput}>
            <Text style={styles.rupeeSymbol}>₹</Text>
            <TextInput
              style={styles.amountField}
              value={amount}
              onChangeText={(text) => setAmount(sanitizeInput(text.replace(/[^0-9]/g, '')))}
              keyboardType="number-pad"
              maxLength={7}
              placeholder="50,000"
              placeholderTextColor={Colors.textDisabled}
            />
          </View>

          <Text style={styles.inputLabel}>SELECT TENURE</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tenurePills}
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
                  style={styles.tenureButton}
                />
              );
            })}
          </ScrollView>

          <View style={styles.emiDisplay}>
            <Text style={styles.emiAmount}>{formatCurrency(emi)}</Text>
            <Text style={styles.emiLabel}>Monthly EMI for {tenure} months</Text>
          </View>

          <View style={styles.emiFooter}>
            <View style={styles.greenBadge}>
              <Text style={styles.greenBadgeText}>0% Interest</Text>
            </View>
            <Text style={styles.feeText}>Proc. Fee: {formatCurrency(PROCESSING_FEE)}</Text>
          </View>
        </View>

        <View style={styles.featuresRow}>
          {features.map((feature) => (
            <View key={feature.label} style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name={feature.icon} size={20} color={Colors.primary} />
              </View>
              <Text style={styles.featureLabel}>{feature.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Eligibility Criteria</Text>
          {eligibility.map((item) => (
            <View key={item.label} style={styles.eligibilityRow}>
              <View style={styles.eligibilityDot} />
              <Text style={styles.eligibilityLabel}>{item.label}:</Text>
              <Text style={styles.eligibilityValue}>{item.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Apply for Loan"
          onPress={handleApply}
          loading={isLoading}
          disabled={numericAmount < 10000}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: { padding: Spacing.xl, paddingBottom: Spacing.md },
  banner: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  bannerBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    alignSelf: 'flex-start',
    marginBottom: Spacing.sm,
  },
  bannerBadgeText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 9,
    color: Colors.textWhite,
    letterSpacing: 0.5,
  },
  bannerTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: Colors.textWhite,
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
  },
  bannerEmoji: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: Spacing.sm,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadow.small,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  inputLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    color: Colors.textSecondary,
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
  },
  amountInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    height: 52,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  rupeeSymbol: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    color: Colors.textSecondary,
    marginRight: 4,
  },
  amountField: {
    flex: 1,
    fontFamily: 'Inter_600SemiBold',
    fontSize: 20,
    color: Colors.textPrimary,
  },
  tenurePills: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  tenureButton: {
    minWidth: 74,
    height: 40,
  },
  emiDisplay: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  emiAmount: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  emiLabel: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
  },
  emiFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  greenBadge: {
    backgroundColor: Colors.successLight,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 99,
  },
  greenBadgeText: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 11,
    color: Colors.success,
  },
  feeText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
  },
  featuresRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadow.small,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  featureItem: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.textSecondary,
  },
  eligibilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  eligibilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  eligibilityLabel: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textPrimary,
  },
  eligibilityValue: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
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
