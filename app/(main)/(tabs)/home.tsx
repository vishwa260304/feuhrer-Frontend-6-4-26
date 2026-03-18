import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';
import { PromoCarousel } from '@/components/home/PromoCarousel';
import { ActiveLoanCard } from '@/components/home/ActiveLoanCard';
import { EMIReminderCard } from '@/components/home/EMIReminderCard';
import { LoanProductCard } from '@/components/home/LoanProductCard';
import { Badge } from '@/components/common/Badge';
import { useAuthStore } from '@/store/authStore';
import { useLoanStore } from '@/store/loanStore';
import { getActiveLoans } from '@/services/loanService';

interface QuickService {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

interface LoanProduct {
  id: string;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  route: string;
  isComingSoon?: boolean;
}

const LOAN_PRODUCTS: LoanProduct[] = [
  {
    id: 'consumer_durable',
    title: 'Consumer Durable',
    subtitle: 'Starting @ 9% p.a.',
    icon: 'phone-portrait',
    iconColor: Colors.primary,
    iconBg: Colors.primaryLight,
    route: '/(main)/apply/consumer-durable',
  },
  {
    id: 'affordable_housing',
    title: 'Affordable Housing',
    subtitle: 'Starting @ 9% p.a.',
    icon: 'home',
    iconColor: '#0D9488',
    iconBg: '#CCFBF1',
    route: '/(main)/apply/affordable-housing',
  },
  {
    id: 'business_loan',
    title: 'Business Loan',
    subtitle: 'Starting @ 9% p.a.',
    icon: 'briefcase',
    iconColor: '#7C3AED',
    iconBg: '#EDE9FE',
    route: '/(main)/apply/business-loan',
  },
  {
    id: 'gold_loan',
    title: 'Gold Loan',
    subtitle: 'Launching Soon',
    icon: 'diamond',
    iconColor: Colors.gold,
    iconBg: Colors.goldLight,
    route: '/(main)/apply/gold-loan',
    isComingSoon: true,
  },
];

export default function HomeScreen() {
  const user = useAuthStore((s) => s.user);
  const setActiveLoans = useLoanStore((s) => s.setActiveLoans);
  const activeLoans = useLoanStore((s) => s.activeLoans);

  useEffect(() => {
    getActiveLoans()
      .then(setActiveLoans)
      .catch(() => {/* silent fail on home load */});
  }, [setActiveLoans]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning,';
    if (hour < 17) return 'Good afternoon,';
    return 'Good evening,';
  };

  const quickServices: QuickService[] = [
    {
      id: 'calculator',
      label: 'Calculator',
      icon: 'calculator',
      onPress: () => router.push('/(main)/apply/consumer-durable'),
    },
    {
      id: 'cibil',
      label: 'CIBIL',
      icon: 'bar-chart',
      onPress: () => Alert.alert('CIBIL Check', 'Coming soon!'),
    },
    {
      id: 'payments',
      label: 'Payments',
      icon: 'wallet',
      onPress: () => Alert.alert('Payments', 'Coming soon!'),
    },
    {
      id: 'support',
      label: 'Support',
      icon: 'headset',
      onPress: () => Alert.alert('Support', 'Call us at 1800-XXX-XXXX'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.greetingRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.[0]?.toUpperCase() ?? 'A'}
              </Text>
            </View>
            <View>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.userName}>{user?.name ?? 'User'}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.bellButton}>
            <Ionicons name="notifications-outline" size={24} color={Colors.textPrimary} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>

        {/* Promo Carousel */}
        <PromoCarousel />

        {/* Active Loan Card */}
        {activeLoans.length > 0 && (
          <ActiveLoanCard
            loan={activeLoans[0]}
            onPayEMI={() => Alert.alert('Pay EMI', 'Redirecting to payment gateway...')}
          />
        )}

        {/* EMI Reminder */}
        <EMIReminderCard
          daysUntilDue={3}
          bankName="HDFC A/C"
          onPress={() => Alert.alert('EMI Reminder', 'Your EMI will be auto-debited.')}
        />

        {/* Quick Services */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Services</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.quickGrid}>
            {quickServices.map((service) => (
              <TouchableOpacity
                key={service.id}
                style={styles.quickItem}
                onPress={service.onPress}
              >
                <View style={styles.quickIconCircle}>
                  <Ionicons name={service.icon} size={22} color={Colors.textSecondary} />
                </View>
                <Text style={styles.quickLabel}>{service.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Explore More */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Explore More</Text>
          <View style={styles.exploreCard}>
            <TouchableOpacity
              style={styles.exploreRow}
              onPress={() => router.push('/(main)/apply/gold-loan')}
            >
              <View style={styles.exploreIconCircle}>
                <Ionicons name="diamond" size={20} color={Colors.gold} />
              </View>
              <View style={styles.exploreContent}>
                <Text style={styles.exploreTitle}>Gold Loans</Text>
                <Text style={styles.exploreSubtitle}>Starting @ 0.88% per month</Text>
              </View>
              <Badge label="Coming Soon" variant="comingSoon" />
            </TouchableOpacity>

            <View style={styles.exploreDivider} />

            <TouchableOpacity style={styles.exploreRow}>
              <View style={[styles.exploreIconCircle, { backgroundColor: Colors.successLight }]}>
                <Ionicons name="people" size={20} color={Colors.success} />
              </View>
              <View style={styles.exploreContent}>
                <Text style={styles.exploreTitle}>Refer & Earn</Text>
                <Text style={styles.exploreSubtitle}>Earn ₹500/lead</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={Colors.textDisabled} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Loan Products */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Loan Products</Text>
          <View style={styles.loanGrid}>
            {LOAN_PRODUCTS.map((product) => (
              <View key={product.id} style={styles.loanGridItem}>
                <LoanProductCard
                  title={product.title}
                  subtitle={product.subtitle}
                  icon={product.icon}
                  iconColor={product.iconColor}
                  iconBg={product.iconBg}
                  isComingSoon={product.isComingSoon}
                  onPress={() => router.push(product.route as Parameters<typeof router.push>[0])}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  scrollView: { flex: 1 },
  scrollContent: { paddingTop: Spacing.md },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.primary,
  },
  greeting: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
  },
  userName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.textPrimary,
  },
  bellButton: {
    position: 'relative',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.error,
    borderWidth: 1.5,
    borderColor: Colors.backgroundLight,
  },

  section: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.primary,
    marginBottom: Spacing.md,
  },

  quickGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickItem: {
    flex: 1,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  quickIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
  },
  quickLabel: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.textSecondary,
  },

  exploreCard: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    ...Shadow.small,
  },
  exploreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  exploreDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 56,
  },
  exploreIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  exploreContent: {
    flex: 1,
  },
  exploreTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  exploreSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
  },

  loanGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  loanGridItem: {
    width: '48%',
  },

  bottomPad: { height: Spacing.xl },
});
