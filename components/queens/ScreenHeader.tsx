import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAppTheme } from '@/contexts/app-theme-context';
import { useCart } from '@/contexts/cart-context';

type Props = {
  title: string;
  subtitle?: string;
};

export function ScreenHeader({ title, subtitle }: Props) {
  const { colors } = useAppTheme();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { lines } = useCart();
  const router = useRouter();

  const openDrawer = () => {
    let current: any = navigation;
    for (let i = 0; i < 8 && current; i++) {
      const state = current.getState?.();
      if (state?.type === 'drawer') {
        current.dispatch(DrawerActions.openDrawer());
        return;
      }
      current = current.getParent?.();
    }
    navigation.dispatch(DrawerActions.openDrawer());
  };

  return (
    <View style={[styles.wrap, { paddingTop: Math.max(insets.top + 4, 16), backgroundColor: colors.background }]}>
      <Pressable
        onPress={openDrawer}
        style={({ pressed }) => [styles.iconBtn, { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.8 : 1 }]}
        accessibilityLabel="Open menu"
        hitSlop={12}>
        <Ionicons name="menu" size={22} color={colors.text} />
      </Pressable>

      <View style={styles.titles}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={[styles.sub, { color: colors.textSecondary }]} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      <Pressable
        onPress={() => router.push('/order')}
        style={({ pressed }) => [styles.iconBtn, { backgroundColor: colors.surfaceMuted, opacity: pressed ? 0.8 : 1 }]}
        accessibilityLabel="View order"
        hitSlop={12}>
        <Ionicons name="bag-handle-outline" size={22} color={colors.text} />
        {lines.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{lines.length > 9 ? '9+' : lines.length}</Text>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  titles: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  sub: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: '600',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 999,
    backgroundColor: '#f5576c',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: { color: '#fff', fontSize: 11, fontWeight: '900' },
});
