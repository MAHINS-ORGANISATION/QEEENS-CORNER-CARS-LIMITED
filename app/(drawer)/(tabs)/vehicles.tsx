import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import type { QueenColors } from '@/constants/queen-theme';
import { VEHICLES, type Vehicle } from '@/constants/vehicles';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useCart } from '@/contexts/cart-context';

export default function VehiclesScreen() {
  const { colors } = useAppTheme();
  const { addVehicle, hasVehicle } = useCart();
  const [selected, setSelected] = useState<Vehicle | null>(null);
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Vehicles" subtitle="Used cars & light commercials" />
      <FlatList
        data={VEHICLES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => {
          const inCart = hasVehicle(item.id);
          return (
            <Animated.View entering={FadeInUp.duration(420).delay(Math.min(index * 55, 380))}>
            <Pressable
              onPress={() => setSelected(item)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  transform: [{ scale: pressed ? 0.98 : 1 }],
                },
              ]}>
              <View style={styles.imgWrap}>
                <Image source={item.image} style={styles.img} contentFit="cover" />
                <LinearGradient
                  colors={[...item.accentGradient, 'transparent']}
                  start={{ x: 0, y: 1 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.imgOverlay}
                />
                <View style={styles.yearBadge}>
                  <Text style={styles.yearText}>{item.year}</Text>
                </View>
                <View style={[styles.bodyBadge, { backgroundColor: item.accentGradient[0] + 'CC' }]}>
                  <Text style={styles.bodyText}>{item.body}</Text>
                </View>
              </View>
              <View style={styles.body}>
                <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.sub, { color: colors.textSecondary }]}>{item.subtitle}</Text>
                <View style={styles.meta}>
                  <Chip icon="speedometer-outline" label={item.mileage} colors={colors} />
                  <Chip icon="flame-outline" label={item.fuel} colors={colors} />
                  <Chip icon="cog-outline" label={item.transmission} colors={colors} />
                </View>
                <View style={styles.actions}>
                  <Pressable
                    onPress={() => setSelected(item)}
                    style={[styles.detailBtn, { borderColor: colors.border }]}>
                    <Ionicons name="eye-outline" size={18} color={colors.text} />
                    <Text style={[styles.detailText, { color: colors.text }]}>View details</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      addVehicle(item.id, item.title);
                    }}
                    disabled={inCart}
                    style={styles.addBtn}>
                    <LinearGradient
                      colors={inCart ? ['#43e97b', '#38f9d7'] : item.accentGradient}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.addBtnGrad}>
                      <Ionicons name={inCart ? 'checkmark' : 'add'} size={20} color="#fff" />
                      <Text style={styles.addText}>{inCart ? 'In cart' : 'Add'}</Text>
                    </LinearGradient>
                  </Pressable>
                </View>
              </View>
            </Pressable>
            </Animated.View>
          );
        }}
      />

      {/* VEHICLE DETAIL MODAL */}
      <Modal visible={!!selected} animationType="slide" transparent onRequestClose={() => setSelected(null)}>
        {selected && (
          <VehicleDetail
            vehicle={selected}
            width={width}
            colors={colors}
            inCart={hasVehicle(selected.id)}
            onClose={() => setSelected(null)}
            onAdd={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              addVehicle(selected.id, selected.title);
            }}
          />
        )}
      </Modal>
    </View>
  );
}

function VehicleDetail({
  vehicle: v,
  width,
  colors,
  inCart,
  onClose,
  onAdd,
}: {
  vehicle: Vehicle;
  width: number;
  colors: QueenColors;
  inCart: boolean;
  onClose: () => void;
  onAdd: () => void;
}) {
  const insets = useSafeAreaInsets();
  const [galleryIdx, setGalleryIdx] = useState(0);
  const galleryImages = [v.image, ...v.gallery];
  return (
    <View style={[styles.detailRoot, { backgroundColor: colors.background }]}>
      {/* Gallery */}
      <View style={styles.gallery}>
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) =>
            setGalleryIdx(Math.round(e.nativeEvent.contentOffset.x / width))
          }>
          {galleryImages.map((uri, i) => (
            <View key={i} style={{ width }}>
              <Image source={uri} style={styles.galleryImg} contentFit="cover" />
            </View>
          ))}
        </ScrollView>
        <LinearGradient
          colors={['rgba(0,0,0,0.45)', 'transparent', 'rgba(0,0,0,0.65)']}
          locations={[0, 0.3, 1]}
          style={StyleSheet.absoluteFillObject}
          pointerEvents="none"
        />
        <Pressable onPress={onClose} style={[styles.closeBtn, { top: insets.top + 10 }]} hitSlop={12}>
          <Ionicons name="close" size={24} color="#fff" />
        </Pressable>
        <View style={styles.galleryDots}>
          {galleryImages.map((_, i) => (
            <View
              key={i}
              style={[
                styles.gDot,
                { backgroundColor: i === galleryIdx ? '#fff' : 'rgba(255,255,255,0.4)', width: i === galleryIdx ? 20 : 8 },
              ]}
            />
          ))}
        </View>
        <Animated.View entering={FadeInUp.duration(500)} style={styles.galleryOverlay}>
          <Text style={styles.gTitle}>{v.title}</Text>
          <Text style={styles.gSub}>{v.subtitle}</Text>
        </Animated.View>
      </View>

      <ScrollView contentContainerStyle={[styles.detailScroll, { paddingBottom: insets.bottom + 100 }]} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(500).delay(100)}>
          {/* Color + body */}
          <View style={styles.tagRow}>
            <View style={[styles.colorTag, { backgroundColor: v.accentGradient[0] + '22' }]}>
              <View style={[styles.colorDot, { backgroundColor: v.accentGradient[0] }]} />
              <Text style={[styles.colorText, { color: v.accentGradient[0] }]}>{v.color}</Text>
            </View>
            <View style={[styles.colorTag, { backgroundColor: colors.surfaceMuted }]}>
              <Ionicons name="car" size={14} color={colors.accent} />
              <Text style={[styles.colorText, { color: colors.text }]}>{v.body}</Text>
            </View>
          </View>

          {/* Specs grid */}
          <Text style={[styles.specHeader, { color: colors.text }]}>Specifications</Text>
          <View style={styles.specGrid}>
            <SpecCard icon="calendar" label="Year" value={v.year} colors={colors} gradient={v.accentGradient} width={width} />
            <SpecCard icon="speedometer" label="Mileage" value={v.mileage} colors={colors} gradient={v.accentGradient} width={width} />
            <SpecCard icon="flame" label="Fuel" value={v.fuel} colors={colors} gradient={v.accentGradient} width={width} />
            <SpecCard icon="cog" label="Transmission" value={v.transmission} colors={colors} gradient={v.accentGradient} width={width} />
            <SpecCard icon="hardware-chip" label="Engine" value={v.engine} colors={colors} gradient={v.accentGradient} width={width} />
            <SpecCard icon="resize" label="Doors" value={v.doors} colors={colors} gradient={v.accentGradient} width={width} />
          </View>

          {/* Features */}
          <Text style={[styles.specHeader, { color: colors.text }]}>Key features</Text>
          <View style={styles.featureList}>
            {v.features.map((f, i) => (
              <Animated.View key={i} entering={ZoomIn.duration(350).delay(200 + i * 50)}>
                <View style={[styles.featureItem, { backgroundColor: colors.surfaceMuted }]}>
                  <Ionicons name="checkmark-circle" size={18} color="#43e97b" />
                  <Text style={[styles.featureText, { color: colors.text }]}>{f}</Text>
                </View>
              </Animated.View>
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={[styles.detailFooter, { paddingBottom: insets.bottom + 16, backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <Pressable onPress={onAdd} disabled={inCart} style={styles.detailCta}>
          <LinearGradient
            colors={inCart ? ['#43e97b', '#38f9d7'] : v.accentGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.detailCtaGrad}>
            <Ionicons name={inCart ? 'checkmark-circle' : 'bag-add'} size={22} color="#fff" />
            <Text style={styles.detailCtaText}>{inCart ? 'In cart' : 'Add to order'}</Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

function Chip({ icon, label, colors }: { icon: React.ComponentProps<typeof Ionicons>['name']; label: string; colors: QueenColors }) {
  return (
    <View style={[styles.chip, { borderColor: colors.border, backgroundColor: colors.surfaceMuted }]}>
      <Ionicons name={icon} size={13} color={colors.accent} />
      <Text style={[styles.chipText, { color: colors.textSecondary }]} numberOfLines={1}>{label}</Text>
    </View>
  );
}

function SpecCard({ icon, label, value, colors, gradient, width }: {
  icon: string;
  label: string;
  value: string;
  colors: QueenColors;
  gradient: [string, string];
  width: number;
}) {
  return (
    <View
      style={[
        styles.specCard,
        {
          width: (Math.min(width, 520) - 50) / 3,
          backgroundColor: colors.surfaceMuted,
          borderColor: colors.border,
        },
      ]}>
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.specIconBg}>
        <Ionicons name={icon as any} size={16} color="#fff" />
      </LinearGradient>
      <Text style={[styles.specLabel, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.specValue, { color: colors.text }]} numberOfLines={1}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { padding: 16, paddingBottom: 16, gap: 18 },
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0px 12px 24px rgba(0,0,0,0.10)',
    elevation: 5,
  },
  imgWrap: { position: 'relative' },
  img: { width: '100%', height: 220 },
  imgOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 100,
    opacity: 0.3,
  },
  yearBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  yearText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  bodyBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  bodyText: { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
  body: { padding: 18 },
  title: { fontSize: 22, fontWeight: '900', letterSpacing: -0.4 },
  sub: { marginTop: 4, fontSize: 14, lineHeight: 20 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
  },
  chipText: { fontSize: 12, fontWeight: '700', flexShrink: 1 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 16 },
  detailBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 14,
    borderWidth: 1,
  },
  detailText: { fontWeight: '700', fontSize: 14 },
  addBtn: { flex: 1, borderRadius: 14, overflow: 'hidden' },
  addBtnGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
    borderRadius: 14,
  },
  addText: { color: '#fff', fontWeight: '800', fontSize: 14 },

  // DETAIL MODAL
  detailRoot: { flex: 1 },
  gallery: { height: 340, position: 'relative' },
  galleryImg: { width: '100%', height: 340 },
  closeBtn: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  galleryDots: {
    position: 'absolute',
    bottom: 76,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  gDot: { height: 6, borderRadius: 999 },
  galleryOverlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 18,
  },
  gTitle: { color: '#fff', fontSize: 28, fontWeight: '900', letterSpacing: -0.6, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
  gSub: { color: 'rgba(255,255,255,0.85)', fontSize: 15, marginTop: 4, fontWeight: '500' },
  detailScroll: { padding: 20 },
  tagRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  colorTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  colorDot: { width: 10, height: 10, borderRadius: 999 },
  colorText: { fontSize: 13, fontWeight: '700' },
  specHeader: { fontSize: 19, fontWeight: '900', letterSpacing: -0.3, marginBottom: 14 },
  specGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  specCard: {
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    gap: 8,
    borderWidth: StyleSheet.hairlineWidth,
  },
  specIconBg: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  specLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 0.3, textTransform: 'uppercase' },
  specValue: { fontSize: 13, fontWeight: '800', textAlign: 'center' },
  featureList: { gap: 8, marginBottom: 16 },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
  },
  featureText: { fontSize: 14, fontWeight: '600' },
  detailFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  detailCta: { borderRadius: 18, overflow: 'hidden' },
  detailCtaGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 18,
    borderRadius: 18,
  },
  detailCtaText: { color: '#fff', fontWeight: '900', fontSize: 17 },
});
