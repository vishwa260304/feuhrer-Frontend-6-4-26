import React from 'react';
import { Alert, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { useAuthStore } from '@/store/authStore';
import { Colors } from '@/theme/colors';
import { BorderRadius, Shadow, Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';

export default function PersonalDetailsScreen() {
  const user = useAuthStore((state) => state.user);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Personal Details" showBack />

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>{user?.name ?? 'Not available'}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Phone Number</Text>
            <Text style={styles.value}>{user?.phone ?? 'Not available'}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.label}>Email Address</Text>
            <Text style={styles.value}>{user?.email ?? 'Not available'}</Text>
          </View>
        </View>

        <Button
          title="Edit"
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
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  label: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  value: {
    ...Typography.bodyMedium,
    color: Colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  button: {
    marginTop: 'auto',
  },
});
