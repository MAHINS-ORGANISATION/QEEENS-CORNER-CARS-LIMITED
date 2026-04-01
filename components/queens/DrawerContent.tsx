import { Ionicons } from '@expo/vector-icons';
import { DrawerContentComponentProps } from '@react-navigation/drawer';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppImages } from '@/constants/app-images';
import { COMPANY } from '@/constants/company';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useProfile } from '@/contexts/profile-context';

type MenuItem = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  route: Href;
  gradient: [string, string];
};

const MENU: MenuItem[] = [
  { icon: 'person-outline', label: 'Profile', route: '/profile', gradient: ['#667eea', '#764ba2'] },
  { icon: 'settings-outline', label: 'Settings', route: '/settings', gradient: ['#f093fb', '#f5576c'] },
  { icon: 'shield-checkmark-outline', label: 'Privacy policy', route: '/privacy', gradient: ['#43e97b', '#38f9d7'] },
  { icon: 'information-circle-outline', label: 'App info', route: '/app-info', gradient: ['#4facfe', '#00f2fe'] },
  { icon: 'chatbubble-ellipses-outline', label: 'Contact', route: '/contact', gradient: ['#fa709a', '#fee140'] },
  { icon: 'receipt-outline', label: 'Order history', route: '/orders-history', gradient: ['#a18cd1', '#fbc2eb'] },
];

export default function DrawerContent(props: DrawerContentComponentProps) {
  const { colors, resolved } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile } = useProfile();

  const go = (path: Href) => {
    props.navigation.closeDrawer();
    router.push(path);
  };

  const avatar = profile?.avatarEmoji ?? '👤';
  const name = profile?.fullName || 'Guest';

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      {/* HERO */}
      <View style={styles.hero}>
        <Image source={AppImages.drawerHero} style={styles.heroImage} contentFit="cover" />
        <LinearGradient
          colors={
            resolved === 'dark'
              ? ['rgba(14,12,16,0.2)', 'rgba(14,12,16,0.92)']
              : ['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.78)']
          }
          style={styles.heroFade}
        />
        <View style={styles.heroText}>
          <View style={styles.avatarCircle}>
            <Text style={styles.emoji}>{avatar}</Text>
          </View>
          <View>
            <Text style={styles.heroName}>{name}</Text>
            <Text style={styles.heroBrand}>{COMPANY.displayName}</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {MENU.map((item) => (
          <Pressable
            key={item.label}
            onPress={() => go(item.route)}
            style={({ pressed }) => [
              styles.row,
              { backgroundColor: pressed ? colors.surfaceMuted : 'transparent' },
            ]}>
            <LinearGradient
              colors={item.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.rowIcon}>
              <Ionicons name={item.icon} size={18} color="#fff" />
            </LinearGradient>
            <Text style={[styles.rowLabel, { color: colors.text }]}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </Pressable>
        ))}

        <View style={[styles.footer, { borderTopColor: colors.border }]}>
          <Text style={[styles.muted, { color: colors.textSecondary }]}>
            No account required. All data stays on this device.
          </Text>
          <Text style={[styles.version, { color: colors.textSecondary }]}>v1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: {
    height: 160,
    position: 'relative',
    overflow: 'hidden',
  },
  heroImage: { ...StyleSheet.absoluteFillObject, opacity: 0.9 },
  heroFade: { ...StyleSheet.absoluteFillObject },
  heroText: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  emoji: { fontSize: 28 },
  heroName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.3,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  heroBrand: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  scroll: {
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginVertical: 1,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
  },
  footer: {
    marginTop: 18,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 6,
  },
  muted: { fontSize: 12, lineHeight: 17 },
  version: { fontSize: 11, fontWeight: '600' },
});
