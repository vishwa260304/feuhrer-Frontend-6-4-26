import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { BorderRadius, Spacing } from '@/theme/spacing';

type BadgeVariant = 'comingSoon' | 'success' | 'error' | 'info' | 'warning';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

export function Badge({ label, variant = 'comingSoon', style }: BadgeProps) {
  return (
    <View style={[styles.base, styles[variant], style]}>
      <Text style={[styles.text, textStyles[variant]]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  comingSoon: {
    backgroundColor: Colors.comingSoonBg,
    borderWidth: 1,
    borderColor: Colors.comingSoonBorder,
  },
  success: {
    backgroundColor: Colors.successLight,
  },
  error: {
    backgroundColor: Colors.errorLight,
  },
  info: {
    backgroundColor: Colors.primaryLight,
  },
  warning: {
    backgroundColor: Colors.goldLight,
  },
  text: {
    ...Typography.tiny,
    fontWeight: '600',
  },
});

const textStyles: Record<BadgeVariant, { color: string }> = {
  comingSoon: { color: Colors.comingSoonText },
  success: { color: Colors.success },
  error: { color: Colors.error },
  info: { color: Colors.primary },
  warning: { color: Colors.goldDark },
};
