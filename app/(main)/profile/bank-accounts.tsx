import React from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export default function BankAccountsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Bank Accounts" showBack />

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconWrap}>
            <Ionicons name="card-outline" size={36} color={Colors.primary} />
          </View>
          <Text style={styles.title}>No bank accounts linked</Text>
          <Text style={styles.subtitle}>
            Add a bank account to streamline disbursals and EMI repayments.
          </Text>
        </View>

        <Button
          title="Link Bank Account"
          onPress={() => Alert.alert('Coming soon')}
          style={styles.button}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: {
    flex: 1,
    padding: Spacing.xl,
    gap: Spacing.lg,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
  },
  title: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  button: {
    marginTop: Spacing.sm,
  },
});
