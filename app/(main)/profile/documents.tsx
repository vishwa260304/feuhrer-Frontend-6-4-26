import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Header } from '@/components/common/Header';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

const DOCUMENTS = [
  { id: 'pan', title: 'PAN', status: 'Verified' as const },
  { id: 'aadhaar', title: 'Aadhaar', status: 'Pending' as const },
];

export default function DocumentsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Documents" showBack />

      <View style={styles.content}>
        <View style={styles.card}>
          {DOCUMENTS.map((document, index) => (
            <React.Fragment key={document.id}>
              <View style={styles.row}>
                <View>
                  <Text style={styles.title}>{document.title}</Text>
                  <Text style={styles.subtitle}>KYC document status</Text>
                </View>
                <View
                  style={[
                    styles.badge,
                    document.status === 'Verified' ? styles.verifiedBadge : styles.pendingBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeText,
                      document.status === 'Verified'
                        ? styles.verifiedBadgeText
                        : styles.pendingBadgeText,
                    ]}
                  >
                    {document.status}
                  </Text>
                </View>
              </View>
              {index < DOCUMENTS.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: {
    flex: 1,
    padding: Spacing.xl,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  title: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  verifiedBadge: {
    backgroundColor: Colors.successLight,
    borderColor: Colors.success,
  },
  pendingBadge: {
    backgroundColor: Colors.goldLight,
    borderColor: Colors.warning,
  },
  badgeText: {
    ...Typography.captionMedium,
  },
  verifiedBadgeText: {
    color: Colors.success,
  },
  pendingBadgeText: {
    color: Colors.warning,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
});
