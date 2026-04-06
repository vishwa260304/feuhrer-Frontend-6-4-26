import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { Spacing, BorderRadius } from '@/theme/spacing';
import { Header } from '@/components/common/Header';
import { Button } from '@/components/common/Button';
import { usePermissions } from '@/hooks/usePermissions';
import * as SecureStore from 'expo-secure-store';

interface PermissionItem {
  key: 'camera' | 'notifications' | 'biometric';
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const PERMISSIONS: PermissionItem[] = [
  {
    key: 'camera',
    title: 'Camera',
    description:
      'Used to capture photos of identity documents and your selfie for KYC.',
    icon: 'camera',
  },
  {
    key: 'notifications',
    title: 'Notifications',
    description:
      'Receive real-time updates on your loan application and payment reminders.',
    icon: 'notifications',
  },
  {
    key: 'biometric',
    title: 'Storage',
    description:
      'Required to upload income proof and bank statements from your device.',
    icon: 'document-attach',
  },
];

export default function PermissionsScreen() {
  const { permissions, requestAll, isLoading } = usePermissions();

  const handleAllow = async () => {
    await requestAll();
    await SecureStore.setItemAsync('fuehrer_permissions_done', 'true');
    router.replace('/(kyc)/pan-details');
  };

  const handleSkip = async () => {
    await SecureStore.setItemAsync('fuehrer_permissions_done', 'true');
    router.replace('/(kyc)/pan-details');
  };

  const getStatusIcon = (status: string) => {
    if (status === 'granted') return 'checkmark-circle';
    if (status === 'denied') return 'close-circle';
    return 'time';
  };

  const getStatusColor = (status: string) => {
    if (status === 'granted') return Colors.success;
    if (status === 'denied') return Colors.error;
    return Colors.textDisabled;
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Permissions required</Text>
        <Text style={styles.subtitle}>
          These permissions help us provide a seamless and secure experience.
        </Text>

        <View style={styles.permissionList}>
          {PERMISSIONS.map((item, index) => {
            const status = permissions[item.key];
            return (
              <React.Fragment key={item.key}>
                <View style={styles.permissionRow}>
                  <View style={styles.iconCircle}>
                    <Ionicons name={item.icon} size={22} color={Colors.primary} />
                  </View>
                  <View style={styles.permissionContent}>
                    <View style={styles.permissionTitleRow}>
                      <Text style={styles.permissionTitle}>{item.title}</Text>
                      <Ionicons
                        name={getStatusIcon(status)}
                        size={16}
                        color={getStatusColor(status)}
                      />
                    </View>
                    <Text style={styles.permissionDescription}>{item.description}</Text>
                  </View>
                </View>
                {index < PERMISSIONS.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            );
          })}
        </View>

        <Text style={styles.privacyNote}>
          🔒 Your data is secure and encrypted. We handle all information according to RBI
          guidelines and will never share it with third parties without your consent.
        </Text>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="Allow & Continue"
          onPress={handleAllow}
          loading={isLoading}
        />
        <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
          <Text style={styles.skipText}>Skip for now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollView: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  permissionList: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
  },
  permissionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    flexShrink: 0,
  },
  permissionContent: {
    flex: 1,
  },
  permissionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  permissionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    color: Colors.textPrimary,
  },
  permissionDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginLeft: 72,
  },
  privacyNote: {
    ...Typography.tiny,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: Spacing.sm,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.md,
    alignItems: 'center',
    gap: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  skipButton: {
    padding: Spacing.sm,
  },
  skipText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
});
