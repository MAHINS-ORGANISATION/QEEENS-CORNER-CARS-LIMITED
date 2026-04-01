import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { COMPANY } from '@/constants/company';
import { useAppTheme } from '@/contexts/app-theme-context';

export default function AppInfoScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="App info" subtitle="Build and publisher details." />
      <View style={styles.body}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.appName, { color: colors.text }]}>{COMPANY.displayName}</Text>
          <Text style={[styles.co, { color: colors.textSecondary }]}>{COMPANY.legalName}</Text>
          <Text style={[styles.ver, { color: colors.text }]}>Version {version}</Text>
        </View>
        <Text style={[styles.muted, { color: colors.textSecondary }]}>
          Built with Expo and React Native. Thank you for supporting local, transparent retail
          experiences.
        </Text>
        <Pressable onPress={() => router.back()} style={styles.back}>
          <Text style={[styles.backText, { color: colors.accent }]}>Close</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  body: { padding: 16, flex: 1 },
  card: {
    borderRadius: 18,
    padding: 20,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 16,
  },
  appName: { fontSize: 22, fontWeight: '900', letterSpacing: -0.4 },
  co: { marginTop: 6, fontSize: 13, fontWeight: '600' },
  ver: { marginTop: 14, fontSize: 15, fontWeight: '800' },
  muted: { fontSize: 13, lineHeight: 20 },
  back: { marginTop: 24, alignItems: 'center', padding: 8 },
  backText: { fontWeight: '700', fontSize: 15 },
});
