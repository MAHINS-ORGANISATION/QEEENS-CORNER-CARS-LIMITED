import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { COMPANY } from '@/constants/company';
import { useAppTheme } from '@/contexts/app-theme-context';

export default function PrivacyScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Privacy policy" subtitle="In-app summary for transparency." />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.p, { color: colors.text }]}>
          {COMPANY.displayName} is published by {COMPANY.legalName}. This application is designed to work
          without requesting device permissions and without sending your personal information to our
          servers.
        </Text>
        <Text style={[styles.h, { color: colors.text }]}>Data handling</Text>
        <Text style={[styles.p, { color: colors.textSecondary }]}>
          The app does not request permissions, does not collect analytics, and does not store personal
          data on-device or on remote servers.
        </Text>
        <Text style={[styles.h, { color: colors.text }]}>No collection</Text>
        <Text style={[styles.p, { color: colors.textSecondary }]}>
          We do not operate in-app analytics, advertising identifiers, account systems, or background data
          syncing. Contact actions (such as phone or email) are handled by your device apps only when you
          choose to use them.
        </Text>
        <Text style={[styles.h, { color: colors.text }]}>Updates</Text>
        <Text style={[styles.p, { color: colors.textSecondary }]}>
          We may update this summary when the app changes. The latest version is always available here in
          the Privacy policy screen (side menu).
        </Text>

        <Pressable onPress={() => router.back()} style={styles.back}>
          <Text style={[styles.backText, { color: colors.accent }]}>Close</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 20 },
  h: { marginTop: 18, marginBottom: 8, fontSize: 16, fontWeight: '800' },
  p: { fontSize: 14, lineHeight: 22 },
  back: { marginTop: 24, alignItems: 'center', padding: 8 },
  backText: { fontWeight: '700', fontSize: 15 },
});
