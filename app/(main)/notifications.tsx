import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '@/components/common/Header';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

const NOTIFICATIONS = [
  {
    id: 'pan-verified',
    title: 'Your PAN has been verified ✅',
    subtitle: 'KYC Step 1 complete',
    timestamp: '2 hours ago',
    icon: 'shield-checkmark-outline' as const,
  },
  {
    id: 'emi-due',
    title: 'EMI due in 3 days 📅',
    subtitle: 'Maintain balance in HDFC A/C',
    timestamp: 'Yesterday',
    icon: 'calendar-outline' as const,
  },
  {
    id: 'application-submitted',
    title: 'Application submitted 🎉',
    subtitle: "We'll review it shortly",
    timestamp: '3 days ago',
    icon: 'document-text-outline' as const,
  },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="Notifications" showBack />

      {NOTIFICATIONS.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="notifications-outline" size={56} color={Colors.textDisabled} />
          <Text style={styles.emptyTitle}>No notifications yet</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
          {NOTIFICATIONS.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.iconCircle}>
                <Ionicons name={item.icon} size={20} color={Colors.primary} />
              </View>
              <View style={styles.textBlock}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.timestamp}>{item.timestamp}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  content: {
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.xl,
  },
  emptyTitle: {
    ...Typography.headingSmall,
    color: Colors.textPrimary,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
    padding: Spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryLight,
  },
  textBlock: {
    flex: 1,
    gap: Spacing.xs,
  },
  title: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  timestamp: {
    ...Typography.caption,
    color: Colors.textDisabled,
  },
});
