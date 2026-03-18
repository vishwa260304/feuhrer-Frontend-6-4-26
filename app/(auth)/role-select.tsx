import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { RoleCard } from '@/components/auth/RoleCard';
import { useAuthStore } from '@/store/authStore';
import type { UserRole } from '@/types/auth.types';

interface RoleOption {
  role: UserRole;
  title: string;
  subtitle: string;
  icon: 'person' | 'briefcase';
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    role: 'customer',
    title: 'Customer',
    subtitle: 'Apply for loans and manage repayments',
    icon: 'person',
  },
  {
    role: 'agent',
    title: 'Agent / Dealer',
    subtitle: 'Create and manage loan applications for customers',
    icon: 'briefcase',
  },
];

export default function RoleSelectScreen() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const setRole = useAuthStore((s) => s.setRole);

  const handleContinue = () => {
    setRole(selectedRole);
    router.push('/(auth)/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Select how you want to use the app</Text>
        <Text style={styles.subtitle}>You can change this later in your profile settings.</Text>

        <View style={styles.cards}>
          {ROLE_OPTIONS.map((option) => (
            <RoleCard
              key={option.role}
              role={option.role}
              title={option.title}
              subtitle={option.subtitle}
              icon={option.icon}
              selected={selectedRole === option.role}
              onSelect={() => setSelectedRole(option.role)}
            />
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button title="Continue" onPress={handleContinue} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: Colors.primary,
    marginBottom: Spacing.sm,
    lineHeight: 28,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  cards: {
    gap: Spacing.sm,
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
