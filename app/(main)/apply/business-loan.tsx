import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';

export default function BusinessLoanScreen() {
  const loanDetails = [
    { label: 'Loan Amount', value: '₹2L – ₹50L' },
    { label: 'Tenure', value: '12–60 Months' },
    { label: 'Example EMI', value: '₹2,124/Lakh' },
    { label: 'Disbursal', value: '⚡ 24–48 hrs' },
  ];

  const useCases = ['Working Capital', 'Expansion', 'Inventory Purchase'];

  const eligibility = [
    {
      icon: 'storefront-outline' as const,
      title: 'Business Vintage',
      desc: 'Minimum 2 years of operational history',
    },
    {
      icon: 'trending-up-outline' as const,
      title: 'Annual Turnover',
      desc: '₹12 Lakhs or more in the last financial year',
    },
    {
      icon: 'document-text-outline' as const,
      title: 'Documentation',
      desc: 'Minimal documentation, primarily GST based',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Business Loan" showBack />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroContent}>
            <View style={styles.noBadge}>
              <Ionicons name="checkmark-circle" size={12} color={Colors.textWhite} />
              <Text style={styles.noBadgeText}>NO COLLATERAL REQUIRED</Text>
            </View>
            <Text style={styles.heroTitle}>Growth capital for your business</Text>
          </View>
          <Text style={styles.heroEmoji}>💼</Text>
        </View>

        <Text style={styles.title}>Flexible funding for business needs</Text>
        <Text style={styles.subtitle}>Customized financial solutions for Indian MSMEs</Text>

        {/* Loan details grid */}
        <View style={styles.detailsGrid}>
          {loanDetails.map((d) => (
            <View key={d.label} style={styles.detailCard}>
              <Text style={styles.detailLabel}>{d.label}</Text>
              <Text style={styles.detailValue}>{d.value}</Text>
            </View>
          ))}
        </View>

        {/* Use cases */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>USE CASES</Text>
          <View style={styles.useCaseTags}>
            {useCases.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Eligibility */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>ELIGIBILITY</Text>
          {eligibility.map((e) => (
            <View key={e.title} style={styles.eligibilityRow}>
              <View style={styles.eligibilityIcon}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
              </View>
              <View style={styles.eligibilityContent}>
                <Text style={styles.eligibilityTitle}>{e.title}</Text>
                <Text style={styles.eligibilityDesc}>{e.desc}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Documents needed */}
        <View style={styles.card}>
          <Text style={styles.sectionLabel}>DOCUMENTS NEEDED</Text>
          {['GST Registration Certificate', 'Last 6 months bank statements', 'PAN Card', 'Aadhaar Card', 'Business proof (any)'].map((doc) => (
            <View key={doc} style={styles.docRow}>
              <Ionicons name="document-outline" size={14} color={Colors.primary} />
              <Text style={styles.docText}>{doc}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Apply for Business Loan →"
          onPress={() => Alert.alert('Application', 'Our business loan advisor will contact you within 2 hours.')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: { paddingBottom: Spacing.md },
  hero: {
    backgroundColor: Colors.navy,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  heroContent: { flex: 1 },
  noBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.success,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 99,
    alignSelf: 'flex-start',
    marginBottom: Spacing.sm,
  },
  noBadgeText: { fontFamily: 'Inter_700Bold', fontSize: 9, color: Colors.textWhite, letterSpacing: 0.5 },
  heroTitle: { fontFamily: 'Inter_700Bold', fontSize: 18, color: Colors.textWhite },
  heroEmoji: { fontSize: 52, marginLeft: Spacing.md },
  title: { fontFamily: 'Inter_700Bold', fontSize: 18, color: Colors.textPrimary, paddingHorizontal: Spacing.xl, marginBottom: 4 },
  subtitle: { fontFamily: 'Inter_400Regular', fontSize: 13, color: Colors.textSecondary, paddingHorizontal: Spacing.xl, marginBottom: Spacing.md },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  detailCard: {
    width: '48%',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
  },
  detailLabel: { fontFamily: 'Inter_400Regular', fontSize: 11, color: Colors.textSecondary, marginBottom: 4 },
  detailValue: { fontFamily: 'Inter_700Bold', fontSize: 15, color: Colors.textPrimary },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    marginHorizontal: Spacing.xl,
    ...Shadow.small,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sectionLabel: {
    fontFamily: 'Inter_700Bold',
    fontSize: 11,
    color: Colors.textSecondary,
    letterSpacing: 0.8,
    marginBottom: Spacing.md,
  },
  useCaseTags: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  tag: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: 99,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  tagText: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: Colors.primary },
  eligibilityRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Spacing.md, gap: Spacing.sm },
  eligibilityIcon: { width: 24, alignItems: 'center', paddingTop: 1 },
  eligibilityContent: { flex: 1 },
  eligibilityTitle: { fontFamily: 'Inter_600SemiBold', fontSize: 14, color: Colors.textPrimary, marginBottom: 2 },
  eligibilityDesc: { fontFamily: 'Inter_400Regular', fontSize: 12, color: Colors.textSecondary },
  docRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  docText: { fontFamily: 'Inter_400Regular', fontSize: 13, color: Colors.textPrimary },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
});
