import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { SuccessIcon } from '@/components/common/SuccessIcon';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export default function LoanSuccessScreen() {
  const { applicationId } = useLocalSearchParams<{ applicationId?: string }>();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Application Status" showBack />

      <View style={styles.content}>
        <SuccessIcon size={96} />

        <View style={styles.copyBlock}>
          <Text style={styles.title}>Application Submitted!</Text>
          <Text style={styles.subtitle}>
            Your application ID is {applicationId ?? 'N/A'}. We&apos;ll review it within 24 hours.
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Application ID</Text>
          <Text style={styles.summaryValue}>{applicationId ?? 'N/A'}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Button
          title="Track Application"
          onPress={() => router.replace('/(main)/(tabs)/loans')}
        />
        <Button
          title="Back to Home"
          variant="outline"
          onPress={() => router.replace('/(main)/(tabs)/home')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.xl,
  },
  copyBlock: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  title: {
    ...Typography.headingMedium,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  summaryCard: {
    width: '100%',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    padding: Spacing.md,
    alignItems: 'center',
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
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    gap: Spacing.md,
  },
});
