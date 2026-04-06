import React, { useMemo } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/common/Button';
import { useLoanStore } from '@/store/loanStore';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export default function CardsScreen() {
  const activeLoans = useLoanStore((state) => state.activeLoans);

  const linkedAccounts = useMemo(
    () =>
      Array.from(
        new Set(
          activeLoans
            .map((loan) => loan.bankAccount)
            .filter((account): account is string => Boolean(account))
        )
      ),
    [activeLoans]
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cards</Text>
      </View>

      {linkedAccounts.length === 0 ? (
        <View style={styles.content}>
          <View style={styles.emptyState}>
            <Ionicons name="card-outline" size={64} color={Colors.textDisabled} />
            <Text style={styles.emptyTitle}>No Cards Yet</Text>
            <Text style={styles.emptySubtitle}>
              Your credit and debit cards will appear here once linked.
            </Text>
            <Button
              title="Link Bank Account"
              onPress={() => Alert.alert('Coming soon!')}
              style={styles.emptyButton}
            />
          </View>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Repayment Cards</Text>
            <View style={styles.sectionCard}>
              {linkedAccounts.map((account, index) => (
                <React.Fragment key={account}>
                  <View style={styles.accountRow}>
                    <View style={styles.accountIcon}>
                      <Ionicons name="business" size={20} color={Colors.primary} />
                    </View>
                    <View style={styles.accountContent}>
                      <Text style={styles.accountTitle}>{account}</Text>
                      <Text style={styles.accountSubtitle}>Auto-debit enabled for repayments</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={18} color={Colors.textDisabled} />
                  </View>
                  {index < linkedAccounts.length - 1 && <View style={styles.divider} />}
                </React.Fragment>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Add a Card</Text>
            <TouchableOpacity
              style={styles.sectionCard}
              onPress={() => Alert.alert('Coming soon!')}
            >
              <View style={styles.addRow}>
                <View style={styles.addIcon}>
                  <Ionicons name="add" size={22} color={Colors.primary} />
                </View>
                <View style={styles.accountContent}>
                  <Text style={styles.accountTitle}>Link a new repayment card</Text>
                  <Text style={styles.accountSubtitle}>We'll support more banks soon</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textDisabled} />
              </View>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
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
    ...Typography.headingMedium,
    color: Colors.textPrimary,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  emptyState: {
    alignItems: 'center',
    gap: Spacing.md,
    width: '100%',
  },
  emptyTitle: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  emptyButton: {
    marginTop: Spacing.sm,
  },
  scrollContent: {
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  section: {
    gap: Spacing.md,
  },
  sectionTitle: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
  },
  sectionCard: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    overflow: 'hidden',
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.md,
  },
  accountIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
  },
  accountContent: {
    flex: 1,
    gap: Spacing.xs,
  },
  accountTitle: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  accountSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 60,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    gap: Spacing.md,
  },
  addIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.backgroundLight,
    borderWidth: 1,
    borderColor: Colors.border,
  },
});
