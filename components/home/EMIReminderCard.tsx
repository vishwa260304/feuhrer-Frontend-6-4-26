import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';

interface EMIReminderCardProps {
  daysUntilDue: number;
  bankName: string;
  onPress?: () => void;
}

export function EMIReminderCard({ daysUntilDue, bankName, onPress }: EMIReminderCardProps) {
  const isUrgent = daysUntilDue <= 3;

  return (
    <TouchableOpacity
      style={[styles.card, isUrgent && styles.cardUrgent]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name="calendar"
          size={22}
          color={isUrgent ? Colors.error : Colors.primary}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>
          Your EMI is due in {daysUntilDue} day{daysUntilDue !== 1 ? 's' : ''}
        </Text>
        <Text style={styles.subtitle}>Maintain balance in {bankName}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={Colors.textDisabled} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.small,
  },
  cardUrgent: {
    borderColor: Colors.errorLight,
    backgroundColor: '#FFF9F9',
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
