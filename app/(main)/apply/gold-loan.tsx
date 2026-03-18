import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  cancelAnimation,
} from 'react-native-reanimated';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { Badge } from '@/components/common/Badge';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius } from '@/theme/spacing';
import { useLoanStore } from '@/store/loanStore';
import { registerGoldLoanNotification } from '@/services/loanService';
import { useAuthStore } from '@/store/authStore';

// Gold Loan Coming Soon Screen — No apply form, no eligibility criteria.
// Only informational + notify me.

export default function GoldLoanComingSoonScreen() {
  const goldLoanNotifyMe = useLoanStore((s) => s.goldLoanNotifyMe);
  const setGoldLoanNotifyMe = useLoanStore((s) => s.setGoldLoanNotifyMe);
  const userId = useAuthStore((s) => s.user?.id ?? 'usr_001');

  const pulseScale = useSharedValue(1);

  useEffect(() => {
    // Slow subtle pulse: 1.0 → 1.05 → 1.0, 2 second cycle
    pulseScale.value = withRepeat(
      withTiming(1.06, { duration: 1000 }),
      -1,
      true
    );
    return () => cancelAnimation(pulseScale);
  }, [pulseScale]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const handleNotifyMe = async () => {
    if (goldLoanNotifyMe) return;

    // EXTERNAL_DEPENDENCY: Register for push notification via FCM when Gold Loan launches
    await registerGoldLoanNotification(userId);
    await setGoldLoanNotifyMe(true);
    Alert.alert(
      'You\'re on the list! 🎉',
      'We\'ll notify you when Gold Loan launches!'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Gold Loan" showBack />

      <View style={styles.content}>
        {/* Gold icon with pulse animation */}
        <Animated.View style={[styles.goldIconContainer, pulseStyle]}>
          <Text style={styles.goldEmoji}>🏅</Text>
        </Animated.View>

        {/* Coming Soon heading */}
        <Text style={styles.comingSoonTitle}>Coming Soon</Text>

        <Text style={styles.subtitle}>
          We are working hard to bring you the best gold loan experience. Stay tuned!
        </Text>

        {/* Launching soon badge */}
        <Badge label="Launching Soon" variant="warning" style={styles.launchBadge} />

        {/* Rate teaser */}
        <Text style={styles.rateTeaser}>Starting @ 0.88% per month</Text>

        {/* What to expect */}
        <View style={styles.teaserCard}>
          <Text style={styles.teaserTitle}>What to expect</Text>
          {[
            '⚡ Instant loan against gold',
            '🔒 Safe and secure storage',
            '💰 Competitive interest rates',
            '📋 Minimal documentation',
          ].map((item) => (
            <Text key={item} style={styles.teaserItem}>{item}</Text>
          ))}
        </View>

        {/* Notify Me button */}
        <View style={styles.buttonContainer}>
          {goldLoanNotifyMe ? (
            <View style={styles.notifiedBanner}>
              <Text style={styles.notifiedText}>✅ You're on the list! We'll notify you when Gold Loan launches.</Text>
            </View>
          ) : (
            <Button
              title="Notify Me"
              onPress={handleNotifyMe}
              variant="outline"
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  goldIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.goldLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.comingSoonBorder,
    marginBottom: Spacing.sm,
  },
  goldEmoji: {
    fontSize: 56,
  },
  comingSoonTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 280,
  },
  launchBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
  },
  rateTeaser: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  teaserCard: {
    width: '100%',
    backgroundColor: Colors.goldLight,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.comingSoonBorder,
    gap: Spacing.sm,
  },
  teaserTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: Colors.goldDark,
    marginBottom: 4,
  },
  teaserItem: {
    fontFamily: 'Inter_400Regular',
    fontSize: 13,
    color: Colors.textSecondary,
  },
  buttonContainer: {
    width: '100%',
    marginTop: Spacing.sm,
  },
  notifiedBanner: {
    backgroundColor: Colors.successLight,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.success,
  },
  notifiedText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 13,
    color: Colors.success,
    textAlign: 'center',
    lineHeight: 18,
  },
});
