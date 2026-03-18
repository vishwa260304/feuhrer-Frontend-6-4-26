import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/theme/colors';
import { Spacing, BorderRadius, Shadow } from '@/theme/spacing';
import { useAuthStore } from '@/store/authStore';
import { logout } from '@/services/authService';

interface ProfileMenuItem {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  isDanger?: boolean;
}

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const logoutAction = useAuthStore((s) => s.logout);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            await logoutAction();
          },
        },
      ]
    );
  };

  const menuItems: ProfileMenuItem[] = [
    { id: 'personal', title: 'Personal Details', icon: 'person-outline', onPress: () => {} },
    { id: 'bank', title: 'Bank Accounts', icon: 'card-outline', onPress: () => {} },
    { id: 'documents', title: 'Documents', icon: 'document-outline', onPress: () => {} },
    { id: 'security', title: 'Security & Privacy', icon: 'shield-checkmark-outline', onPress: () => {} },
    { id: 'notifications', title: 'Notifications', icon: 'notifications-outline', onPress: () => {} },
    { id: 'help', title: 'Help & Support', icon: 'help-circle-outline', onPress: () => {} },
    { id: 'about', title: 'About Fuehrer NBFC', icon: 'information-circle-outline', onPress: () => {} },
    { id: 'logout', title: 'Logout', icon: 'log-out-outline', onPress: handleLogout, isDanger: true },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>
              {user?.name?.[0]?.toUpperCase() ?? 'A'}
            </Text>
          </View>
          <View>
            <Text style={styles.profileName}>{user?.name ?? 'User'}</Text>
            <Text style={styles.profilePhone}>{user?.phone ?? ''}</Text>
            <View style={styles.kycBadge}>
              <Ionicons name="checkmark-circle" size={12} color={Colors.success} />
              <Text style={styles.kycText}>KYC Verified</Text>
            </View>
          </View>
        </View>

        {/* Menu items */}
        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <React.Fragment key={item.id}>
              <TouchableOpacity
                style={styles.menuItem}
                onPress={item.onPress}
              >
                <View style={[styles.menuIcon, item.isDanger && styles.menuIconDanger]}>
                  <Ionicons
                    name={item.icon}
                    size={18}
                    color={item.isDanger ? Colors.error : Colors.textSecondary}
                  />
                </View>
                <Text style={[styles.menuTitle, item.isDanger && styles.menuTitleDanger]}>
                  {item.title}
                </Text>
                {!item.isDanger && (
                  <Ionicons name="chevron-forward" size={16} color={Colors.textDisabled} />
                )}
              </TouchableOpacity>
              {index < menuItems.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        <Text style={styles.versionText}>Fuehrer NBFC v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.backgroundLight },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.background,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontFamily: 'Inter_700Bold', fontSize: 20, color: Colors.textPrimary },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    margin: Spacing.xl,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadow.medium,
  },
  avatarLarge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: 'Inter_700Bold', fontSize: 24, color: Colors.primary },
  profileName: { fontFamily: 'Inter_700Bold', fontSize: 18, color: Colors.textPrimary, marginBottom: 2 },
  profilePhone: { fontFamily: 'Inter_400Regular', fontSize: 13, color: Colors.textSecondary, marginBottom: 6 },
  kycBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  kycText: { fontFamily: 'Inter_500Medium', fontSize: 11, color: Colors.success },
  menuCard: {
    marginHorizontal: Spacing.xl,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.backgroundLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  menuIconDanger: { backgroundColor: Colors.errorLight },
  menuTitle: { flex: 1, fontFamily: 'Inter_500Medium', fontSize: 14, color: Colors.textPrimary },
  menuTitleDanger: { color: Colors.error },
  divider: { height: 1, backgroundColor: Colors.border, marginLeft: 64 },
  versionText: {
    textAlign: 'center',
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    color: Colors.textDisabled,
    marginBottom: Spacing.xl,
  },
});
