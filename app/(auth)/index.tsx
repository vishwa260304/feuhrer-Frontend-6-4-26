import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  SafeAreaView,
  Image,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing, BorderRadius } from '@/theme/spacing';
import { Button } from '@/components/common/Button';
import { TERMS_URL, PRIVACY_URL } from '@/utils/constants';

export default function LandingScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <Ionicons name="shield-checkmark" size={40} color={Colors.primary} />
          </View>
          <Text style={styles.brandName}>Fuehrer</Text>
          <Text style={styles.brandTagline}>NBFC</Text>
        </View>

        {/* Hero text */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>
            Smart loans.{'\n'}Clear terms.{'\n'}Reliable service.
          </Text>
          <Text style={styles.heroSubtitle}>
            Apply for loans, track applications, and manage EMIs securely.
          </Text>
        </View>

        {/* Feature pills */}
        <View style={styles.featurePills}>
          {['RBI Compliant', 'Instant Approval', 'Secure & Encrypted'].map((feature) => (
            <View key={feature} style={styles.pill}>
              <Ionicons name="checkmark-circle" size={12} color={Colors.success} />
              <Text style={styles.pillText}>{feature}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Bottom CTA */}
      <View style={styles.bottomSection}>
        <Button
          title="Get Started"
          onPress={() => router.push('/(auth)/role-select')}
        />

        <TouchableOpacity
          style={styles.loginRow}
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.loginText}>Already registered? </Text>
          <Text style={styles.loginLink}>Log in</Text>
        </TouchableOpacity>

        <Text style={styles.legalText}>
          By using this app, you agree to our{' '}
          <Text style={styles.legalLink} onPress={() => Linking.openURL(TERMS_URL)}>
            Terms
          </Text>
          {' & '}
          <Text style={styles.legalLink} onPress={() => Linking.openURL(PRIVACY_URL)}>
            Privacy Policy
          </Text>
        </Text>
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
  logoSection: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  brandName: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    color: Colors.primary,
    letterSpacing: 1,
  },
  brandTagline: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: Colors.textSecondary,
    letterSpacing: 3,
    marginTop: 2,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  heroTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: Colors.primary,
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: Spacing.md,
  },
  heroSubtitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  featurePills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  pillText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 11,
    color: Colors.textSecondary,
  },
  bottomSection: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    color: Colors.textSecondary,
  },
  loginLink: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.primary,
  },
  legalText: {
    fontFamily: 'Inter_400Regular',
    fontSize: 11,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },
  legalLink: {
    color: Colors.primary,
    fontFamily: 'Inter_500Medium',
  },
});
