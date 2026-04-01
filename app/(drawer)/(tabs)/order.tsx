import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInLeft } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { COMPANY } from '@/constants/company';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useCart } from '@/contexts/cart-context';
import { useOrders } from '@/contexts/orders-context';
import { useProfile } from '@/contexts/profile-context';
import { generateAndShareOrderPdf, generateReference } from '@/utils/order-pdf';

const STEPS = ['Select items', 'Review order', 'Generate PDF'];

export default function OrderScreen() {
  const { colors } = useAppTheme();
  const { lines, removeLine, clear } = useCart();
  const { profile, hasCompleteProfile } = useProfile();
  const { addOrder } = useOrders();
  const router = useRouter();
  const [notes, setNotes] = useState('');
  const [busy, setBusy] = useState(false);

  const stepIdx = lines.length === 0 ? 0 : busy ? 2 : 1;

  const confirm = async () => {
    if (!lines.length) {
      Alert.alert('Empty order', 'Add vehicles or services before confirming.');
      return;
    }
    if (!hasCompleteProfile || !profile) {
      Alert.alert(
        'Create your profile',
        'To generate your order document, please add your name, email, and phone in Profile.',
        [
          { text: 'Not now', style: 'cancel' },
          { text: 'Open profile', onPress: () => router.push('/profile') },
        ],
      );
      return;
    }
    Alert.alert(
      'Confirm order',
      'We will create a PDF with your order summary and company details. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            setBusy(true);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            try {
              const reference = generateReference('QG');
              await generateAndShareOrderPdf({
                profile,
                lines,
                reference,
                orderNotes: notes.trim() || undefined,
              });
              await addOrder({
                reference,
                createdAt: new Date().toISOString(),
                lines,
                orderNotes: notes.trim() || undefined,
              });
              clear();
              setNotes('');
              router.replace('/contact');
            } catch (e: unknown) {
              const msg = e instanceof Error ? e.message : 'Unknown error';
              Alert.alert('PDF error', msg);
            } finally {
              setBusy(false);
            }
          },
        },
      ],
    );
  };

  const vehicleCount = lines.filter((l) => l.kind === 'vehicle').length;
  const serviceCount = lines.filter((l) => l.kind === 'service').length;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Your order" subtitle="Professional request — no pricing shown." />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

        {/* STEP INDICATOR */}
        <Animated.View entering={FadeIn.duration(500)}>
          <View style={styles.steps}>
            {STEPS.map((s, i) => {
              const active = i <= stepIdx;
              const current = i === stepIdx;
              return (
                <View key={s} style={styles.step}>
                  <View style={[styles.stepDot, active && styles.stepDotActive, { borderColor: active ? '#667eea' : colors.border }]}>
                    {active ? (
                      <LinearGradient
                        colors={current ? ['#667eea', '#764ba2'] : ['#43e97b', '#38f9d7']}
                        style={styles.stepDotFill}
                      />
                    ) : null}
                    {!active && <View style={[styles.stepDotInner, { backgroundColor: colors.surfaceMuted }]} />}
                  </View>
                  <Text style={[styles.stepLabel, { color: active ? colors.text : colors.textSecondary }]}>{s}</Text>
                  {i < STEPS.length - 1 && (
                    <View style={[styles.stepLine, { backgroundColor: i < stepIdx ? '#667eea' : colors.border }]} />
                  )}
                </View>
              );
            })}
          </View>
        </Animated.View>

        {/* SUMMARY BAR */}
        {lines.length > 0 && (
          <Animated.View entering={FadeInDown.duration(400).delay(80)}>
            <View style={[styles.summary, { backgroundColor: colors.surfaceMuted, borderColor: colors.border }]}>
              <View style={styles.summaryItem}>
                <Ionicons name="car-sport" size={18} color="#667eea" />
                <Text style={[styles.summaryCount, { color: colors.text }]}>{vehicleCount}</Text>
                <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Vehicles</Text>
              </View>
              <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
              <View style={styles.summaryItem}>
                <Ionicons name="construct" size={18} color="#f5576c" />
                <Text style={[styles.summaryCount, { color: colors.text }]}>{serviceCount}</Text>
                <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Services</Text>
              </View>
              <View style={[styles.summaryDivider, { backgroundColor: colors.border }]} />
              <View style={styles.summaryItem}>
                <Ionicons name="layers" size={18} color="#43e97b" />
                <Text style={[styles.summaryCount, { color: colors.text }]}>{lines.length}</Text>
                <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Total</Text>
              </View>
            </View>
          </Animated.View>
        )}

        {/* EMPTY STATE */}
        {lines.length === 0 ? (
          <Animated.View entering={FadeInDown.duration(500).delay(120)}>
            <View style={[styles.empty, { backgroundColor: colors.surfaceMuted, borderColor: colors.border }]}>
              <LinearGradient
                colors={['#667eea', '#764ba2']}
                style={styles.emptyIcon}>
                <Ionicons name="bag-handle-outline" size={36} color="#fff" />
              </LinearGradient>
              <Text style={[styles.emptyTitle, { color: colors.text }]}>Your order is empty</Text>
              <Text style={[styles.emptyBody, { color: colors.textSecondary }]}>
                Browse vehicles or services and tap &ldquo;Add to order&rdquo; to get started.
              </Text>
              <View style={styles.emptyActions}>
                <Pressable onPress={() => router.push('/vehicles')} style={styles.emptyBtn}>
                  <LinearGradient colors={['#667eea', '#764ba2']} style={styles.emptyBtnGrad}>
                    <Ionicons name="car-sport" size={18} color="#fff" />
                    <Text style={styles.emptyBtnText}>Vehicles</Text>
                  </LinearGradient>
                </Pressable>
                <Pressable onPress={() => router.push('/services')} style={styles.emptyBtn}>
                  <LinearGradient colors={['#f093fb', '#f5576c']} style={styles.emptyBtnGrad}>
                    <Ionicons name="construct" size={18} color="#fff" />
                    <Text style={styles.emptyBtnText}>Services</Text>
                  </LinearGradient>
                </Pressable>
              </View>
            </View>
          </Animated.View>
        ) : (
          /* ORDER LINES */
          lines.map((line, index) => (
            <Animated.View
              key={`${line.kind}-${line.id}-${index}`}
              entering={FadeInLeft.duration(380).delay(Math.min(index * 50, 300))}>
              <View style={[styles.line, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                <LinearGradient
                  colors={line.kind === 'vehicle' ? ['#667eea', '#764ba2'] : ['#f093fb', '#f5576c']}
                  style={styles.lineIcon}>
                  <Ionicons
                    name={line.kind === 'vehicle' ? 'car-sport' : 'construct'}
                    size={18}
                    color="#fff"
                  />
                </LinearGradient>
                <View style={styles.lineText}>
                  <Text style={[styles.lineKind, { color: line.kind === 'vehicle' ? '#667eea' : '#f5576c' }]}>
                    {line.kind === 'vehicle' ? 'Vehicle' : 'Service'}
                  </Text>
                  <Text style={[styles.lineLabel, { color: colors.text }]}>{line.label}</Text>
                </View>
                <Pressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    removeLine(index);
                  }}
                  hitSlop={10}
                  style={({ pressed }) => [styles.removeBtn, { opacity: pressed ? 0.7 : 1 }]}>
                  <Ionicons name="close-circle" size={24} color={colors.textSecondary} />
                </Pressable>
              </View>
            </Animated.View>
          ))
        )}

        {/* NOTES */}
        <Text style={[styles.label, { color: colors.textSecondary }]}>Order notes (optional)</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Timing, preferences, questions…"
          placeholderTextColor={colors.textSecondary}
          multiline
          style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
        />

        {/* CONFIRM */}
        <Pressable
          onPress={confirm}
          disabled={busy}
          style={({ pressed }) => [styles.confirmWrap, { opacity: busy ? 0.65 : pressed ? 0.92 : 1 }]}>
          <LinearGradient
            colors={['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.confirmGrad}>
            {busy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons name="document-text" size={22} color="#fff" />
                <Text style={styles.confirmText}>Confirm & generate PDF</Text>
              </>
            )}
          </LinearGradient>
        </Pressable>

        <Text style={[styles.legal, { color: colors.textSecondary }]}>
          {COMPANY.legalName} — references are for your records only.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 20 },

  // STEPS
  steps: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, justifyContent: 'center', gap: 0 },
  step: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepDot: { width: 28, height: 28, borderRadius: 999, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  stepDotActive: {},
  stepDotFill: { width: 16, height: 16, borderRadius: 999 },
  stepDotInner: { width: 12, height: 12, borderRadius: 999 },
  stepLabel: { fontSize: 12, fontWeight: '700' },
  stepLine: { width: 20, height: 2, borderRadius: 999, marginHorizontal: 4 },

  // SUMMARY
  summary: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 16,
    alignItems: 'center',
  },
  summaryItem: { flex: 1, alignItems: 'center', gap: 4 },
  summaryCount: { fontSize: 22, fontWeight: '900' },
  summaryLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.3 },
  summaryDivider: { width: 1, height: 36 },

  // EMPTY
  empty: {
    padding: 28,
    borderRadius: 22,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    gap: 14,
    marginBottom: 16,
  },
  emptyIcon: { width: 72, height: 72, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 20, fontWeight: '900' },
  emptyBody: { textAlign: 'center', fontSize: 14, lineHeight: 21 },
  emptyActions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  emptyBtn: { borderRadius: 14, overflow: 'hidden' },
  emptyBtnGrad: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 14 },
  emptyBtnText: { color: '#fff', fontWeight: '800', fontSize: 14 },

  // LINE ITEMS
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 10,
    gap: 12,
    boxShadow: '0px 4px 10px rgba(0,0,0,0.06)',
    elevation: 2,
  },
  lineIcon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  lineText: { flex: 1 },
  lineKind: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
  lineLabel: { marginTop: 4, fontSize: 16, fontWeight: '700' },
  removeBtn: { padding: 4 },

  // INPUT
  label: { marginTop: 12, marginBottom: 8, fontSize: 12, fontWeight: '800', letterSpacing: 0.4, textTransform: 'uppercase' },
  input: {
    minHeight: 96,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 16,
    padding: 16,
    textAlignVertical: 'top',
    fontSize: 15,
    marginBottom: 20,
  },

  // CONFIRM
  confirmWrap: { borderRadius: 18, overflow: 'hidden' },
  confirmGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 18,
    borderRadius: 18,
  },
  confirmText: { color: '#fff', fontWeight: '900', fontSize: 17 },
  legal: { marginTop: 14, fontSize: 11, lineHeight: 16, textAlign: 'center' },
});
