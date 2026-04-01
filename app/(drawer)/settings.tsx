import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { useAppTheme } from '@/contexts/app-theme-context';

export default function SettingsScreen() {
  const { colors, preference, setPreference } = useAppTheme();
  const router = useRouter();

  const options: { key: typeof preference; label: string; desc: string }[] = [
    { key: 'system', label: 'System', desc: 'Match device light/dark mode' },
    { key: 'light', label: 'Light', desc: 'Bright surfaces and crisp contrast' },
    { key: 'dark', label: 'Dark', desc: 'Low-glare for night viewing' },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Settings" subtitle="Appearance and preferences." />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={[styles.section, { color: colors.textSecondary }]}>Theme</Text>
        {options.map((o) => {
          const active = preference === o.key;
          return (
            <Pressable
              key={o.key}
              onPress={() => setPreference(o.key)}
              style={({ pressed }) => [
                styles.row,
                {
                  backgroundColor: colors.surface,
                  borderColor: active ? colors.accent : colors.border,
                  opacity: pressed ? 0.94 : 1,
                },
              ]}>
              <View style={styles.rowText}>
                <Text style={[styles.rowTitle, { color: colors.text }]}>{o.label}</Text>
                <Text style={[styles.rowDesc, { color: colors.textSecondary }]}>{o.desc}</Text>
              </View>
              {active ? (
                <Ionicons name="checkmark-circle" size={24} color={colors.accent} />
              ) : (
                <Ionicons name="ellipse-outline" size={22} color={colors.textSecondary} />
              )}
            </Pressable>
          );
        })}

        <View style={[styles.note, { backgroundColor: colors.surfaceMuted, borderColor: colors.border }]}>
          <Ionicons name="phone-portrait-outline" size={20} color={colors.accent} />
          <Text style={[styles.noteText, { color: colors.textSecondary }]}>
            Theme applies for the current app session only. No analytics, storage, or cloud sync.
          </Text>
        </View>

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
  section: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 10,
    gap: 12,
  },
  rowText: { flex: 1 },
  rowTitle: { fontSize: 17, fontWeight: '800' },
  rowDesc: { marginTop: 4, fontSize: 13, lineHeight: 18 },
  note: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    marginTop: 8,
    alignItems: 'flex-start',
  },
  noteText: { flex: 1, fontSize: 12, lineHeight: 17 },
  back: { marginTop: 20, alignItems: 'center', padding: 8 },
  backText: { fontWeight: '700', fontSize: 15 },
});
