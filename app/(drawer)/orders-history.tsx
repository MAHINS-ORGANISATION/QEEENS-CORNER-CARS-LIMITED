import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useOrders } from '@/contexts/orders-context';

export default function OrdersHistoryScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const { orders } = useOrders();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Order history" subtitle="Available during this app session only." />
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={[styles.empty, { borderColor: colors.border }]}>
            <Ionicons name="receipt-outline" size={40} color={colors.textSecondary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No orders yet</Text>
            <Text style={[styles.emptyBody, { color: colors.textSecondary }]}>
              Confirm an order from the Order tab to see it here.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.cardTop}>
              <Text style={[styles.ref, { color: colors.accent }]}>{item.reference}</Text>
              <Text style={[styles.date, { color: colors.textSecondary }]}>
                {new Date(item.createdAt).toLocaleString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </Text>
            </View>
            <Text style={[styles.lines, { color: colors.text }]}>
              {item.lines.map((l) => l.label).join(' · ')}
            </Text>
            {item.orderNotes ? (
              <Text style={[styles.notes, { color: colors.textSecondary }]}>Notes: {item.orderNotes}</Text>
            ) : null}
          </View>
        )}
        ListFooterComponent={
          <Pressable onPress={() => router.back()} style={styles.back}>
            <Text style={[styles.backText, { color: colors.accent }]}>Close</Text>
          </Pressable>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { padding: 16, paddingBottom: 20, gap: 12, flexGrow: 1 },
  empty: {
    padding: 24,
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderStyle: 'dashed',
    alignItems: 'center',
    gap: 8,
    marginTop: 24,
  },
  emptyTitle: { fontSize: 18, fontWeight: '800', marginTop: 8 },
  emptyBody: { textAlign: 'center', fontSize: 14, lineHeight: 20 },
  card: {
    borderRadius: 16,
    padding: 14,
    borderWidth: StyleSheet.hairlineWidth,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  ref: { fontSize: 15, fontWeight: '900', letterSpacing: 0.2 },
  date: { fontSize: 12, fontWeight: '600' },
  lines: { marginTop: 10, fontSize: 14, lineHeight: 20, fontWeight: '600' },
  notes: { marginTop: 8, fontSize: 13, lineHeight: 18 },
  back: { alignItems: 'center', padding: 16 },
  backText: { fontWeight: '700', fontSize: 15 },
});
