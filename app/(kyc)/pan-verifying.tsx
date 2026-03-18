import React, { useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing } from '@/theme/spacing';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useKYCStore } from '@/store/kycStore';
import { verifyPAN } from '@/services/kycService';
import { useAuthStore } from '@/store/authStore';

export default function PANVerifyingScreen() {
  const panNumber = useKYCStore((s) => s.panNumber);
  const setPANStatus = useKYCStore((s) => s.setPANStatus);
  const setPANDetails = useKYCStore((s) => s.setPANDetails);
  const userId = useAuthStore((s) => s.user?.id ?? 'usr_001');

  useEffect(() => {
    const runVerification = async () => {
      setPANStatus('verifying');
      try {
        const result = await verifyPAN({
          panNumber: panNumber ?? '',
          userId,
        });

        if (result.success) {
          setPANStatus('verified');
          setPANDetails(result.panDetails);
          router.replace('/(kyc)/pan-success');
        } else {
          setPANStatus('failed');
          router.back();
        }
      } catch {
        setPANStatus('failed');
        router.back();
      }
    };

    void runVerification();
  }, [panNumber, userId, setPANStatus, setPANDetails]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Spinner with icon overlay */}
        <View style={styles.spinnerContainer}>
          <LoadingSpinner size={80} color={Colors.primary} thickness={5} />
          <View style={styles.iconOverlay}>
            <Text style={styles.lockIcon}>🔐</Text>
          </View>
        </View>

        <Text style={styles.title}>Verifying your PAN details</Text>
        <Text style={styles.subtitle}>
          This usually takes a few seconds.{'\n'}Please do not close the app.
        </Text>

        <View style={styles.securityBadges}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>🔒 SECURE NBFC VERIFICATION</Text>
          </View>
          <View style={styles.badge}>
            <View style={styles.dot} />
            <Text style={styles.badgeText}>API LINK ESTABLISHED</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  spinnerContainer: {
    position: 'relative',
    marginBottom: Spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    fontSize: 28,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xxl,
  },
  securityBadges: {
    alignItems: 'center',
    gap: Spacing.sm,
    position: 'absolute',
    bottom: Spacing.xxl,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  },
  badgeText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
    color: Colors.textDisabled,
    letterSpacing: 0.5,
  },
});
