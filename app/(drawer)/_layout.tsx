import { Drawer } from 'expo-router/drawer';
import React from 'react';

import DrawerContent from '@/components/queens/DrawerContent';
import { useAppTheme } from '@/contexts/app-theme-context';

export default function DrawerLayout() {
  const { colors } = useAppTheme();

  const hidden = { drawerItemStyle: { display: 'none' as const }, title: '' };

  return (
    <Drawer
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: { backgroundColor: colors.background, width: 304 },
        drawerActiveTintColor: colors.accent,
        drawerInactiveTintColor: colors.textSecondary,
        overlayColor: 'rgba(0,0,0,0.42)',
        swipeEnabled: true,
        swipeEdgeWidth: 56,
      }}>
      <Drawer.Screen name="(tabs)" options={{ title: "Queen's Garage" }} />
      <Drawer.Screen name="profile" options={hidden} />
      <Drawer.Screen name="settings" options={hidden} />
      <Drawer.Screen name="privacy" options={hidden} />
      <Drawer.Screen name="app-info" options={hidden} />
      <Drawer.Screen name="contact" options={hidden} />
      <Drawer.Screen name="orders-history" options={hidden} />
    </Drawer>
  );
}
