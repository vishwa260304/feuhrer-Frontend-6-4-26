import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';
import { Badge } from '@/components/common/Badge';

interface LoanProductCardProps {
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  onPress: () => void;
  isComingSoon?: boolean;
}

export function LoanProductCard({
  title,
  subtitle,
  icon,
  iconColor,
  iconBg,
  onPress,
  isComingSoon = false,
}: LoanProductCardProps) {
  const pulseScale = useSharedValue(1);

  React.useEffect(() => {
    if (isComingSoon) {
      pulseScale.value = withRepeat(
        withTiming(1.06, { duration: 1000 }),
        -1,
        true
      );
    }
    return () => cancelAnimation(pulseScale);
  }, [isComingSoon, pulseScale]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  return (
    <TouchableOpacity
      style={[styles.card, isComingSoon && styles.cardDimmed]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {isComingSoon && (
        <View style={styles.badgeContainer}>
          <Badge label="Coming Soon" variant="comingSoon" />
        </View>
      )}

      <Animated.View style={[styles.iconCircle, { backgroundColor: iconBg }, isComingSoon && pulseStyle]}>
        <Ionicons name={icon} size={26} color={iconColor} />
      </Animated.View>

      <Text style={[styles.title, isComingSoon && styles.titleDimmed]}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'flex-start',
    minHeight: 110,
    ...Shadow.small,
  },
  cardDimmed: {
    opacity: 0.7,
  },
  badgeContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    zIndex: 10,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  title: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 13,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  titleDimmed: {
    color: Colors.textSecondary,
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.textSecondary,
    lineHeight: 15,
  },
});
