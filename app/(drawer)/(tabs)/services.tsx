import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { FlatList, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { SERVICES, type ServiceItem } from '@/constants/services-catalog';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useCart } from '@/contexts/cart-context';

export default function ServicesScreen() {
  const { colors } = useAppTheme();
  const { addService, hasService } = useCart();
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Services" subtitle="Professional support at every stage." />
      <FlatList
        data={SERVICES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <Animated.View entering={FadeInDown.duration(450)}>
            <LinearGradient
              colors={['#667eea18', '#764ba218']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={[styles.headerCard, { borderColor: colors.border }]}>
              <Ionicons name="sparkles" size={24} color="#667eea" />
              <Text style={[styles.headerText, { color: colors.textSecondary }]}>
                Tap a card for full details, or use Add to order from the list or detail screen.
              </Text>
            </LinearGradient>
          </Animated.View>
        }
        renderItem={({ item, index }) => {
          const inCart = hasService(item.id);
          return (
            <Animated.View entering={FadeInDown.duration(420).delay(Math.min(index * 60, 400))}>
            <Pressable
              onPress={() => {
                setSelected(item);
              }}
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
                  colors={[item.gradient[0] + 'AA', 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.imgOverlay}
                />
                <Animated.View entering={ZoomIn.duration(450).delay(Math.min(index * 60 + 200, 600))}>
                  <LinearGradient
                    colors={item.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.iconFloat}>
                    <Ionicons name={item.icon as any} size={28} color="#fff" />
                  </LinearGradient>
                </Animated.View>
              </View>
              <View style={styles.body}>
                <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.desc, { color: colors.textSecondary }]}>{item.description}</Text>
                <View style={styles.ctaRow}>
                  <Pressable
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      addService(item.id, item.title);
                    }}
                    disabled={inCart}
                    style={[styles.addTag, { backgroundColor: item.gradient[0] + '18' }]}>
                    <Ionicons
                      name={inCart ? 'checkmark-circle' : 'add-circle'}
                      size={18}
                      color={inCart ? '#22c55e' : item.gradient[0]}
                    />
                    <Text style={[styles.addTagText, { color: inCart ? '#22c55e' : item.gradient[0] }]}>
                      {inCart ? 'In cart' : 'Add to order'}
                    </Text>
                  </Pressable>
                  <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                </View>
              </View>
            </Pressable>
            </Animated.View>
          );
        }}
      />
      <Modal visible={!!selected} animationType="slide" transparent onRequestClose={() => setSelected(null)}>
        {selected && (
          <ServiceDetail
            service={selected}
            inCart={hasService(selected.id)}
            onAdd={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              addService(selected.id, selected.title);
            }}
            onClose={() => setSelected(null)}
          />
        )}
      </Modal>
    </View>
  );
}

function ServiceDetail({
  service,
  inCart,
  onAdd,
  onClose,
}: {
  service: ServiceItem;
  inCart: boolean;
  onAdd: () => void;
  onClose: () => void;
}) {
  const { colors } = useAppTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.detailRoot, { backgroundColor: colors.background }]}>
      <View style={styles.detailHero}>
        <Image source={service.image} style={styles.detailHeroImg} contentFit="cover" />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.7)']}
          locations={[0.2, 1]}
          style={StyleSheet.absoluteFillObject}
        />
        <Pressable onPress={onClose} style={[styles.detailClose, { top: insets.top + 10 }]}>
          <Ionicons name="close" size={22} color="#fff" />
        </Pressable>
        <View style={styles.detailHeroText}>
          <LinearGradient colors={service.gradient} style={styles.detailIcon}>
            <Ionicons name={service.icon as any} size={26} color="#fff" />
          </LinearGradient>
          <Text style={styles.detailTitle}>{service.title}</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={[styles.detailBody, { paddingBottom: insets.bottom + 120 }]}>
        <Text style={[styles.detailLead, { color: colors.text }]}>{service.overview}</Text>

        {service.sections.map((section, si) => (
          <View
            key={si}
            style={[styles.detailSection, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={[styles.detailSectionTitle, { color: colors.text }]}>{section.title}</Text>
            {section.paragraphs?.map((p, pi) => (
              <Text key={pi} style={[styles.detailParagraph, { color: colors.textSecondary }]}>
                {p}
              </Text>
            ))}
            {section.bullets?.map((line, bi) => (
              <View key={bi} style={styles.detailBulletRow}>
                <View style={[styles.detailBulletDot, { backgroundColor: service.gradient[0] }]} />
                <Text style={[styles.detailBulletText, { color: colors.text }]}>{line}</Text>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>

      <View style={[styles.detailFooter, { backgroundColor: colors.surface, borderTopColor: colors.border, paddingBottom: insets.bottom + 16 }]}>
        <Pressable onPress={onAdd} disabled={inCart} style={styles.detailCta}>
          <LinearGradient
            colors={inCart ? ['#43e97b', '#38f9d7'] : service.gradient}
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

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { padding: 16, paddingBottom: 16, gap: 16 },
  headerCard: {
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 4,
    alignItems: 'center',
  },
  headerText: { flex: 1, fontSize: 14, lineHeight: 20 },
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0px 10px 20px rgba(0,0,0,0.08)',
    elevation: 4,
  },
  imgWrap: { position: 'relative', height: 160 },
  img: { width: '100%', height: 160 },
  imgOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.4,
  },
  iconFloat: {
    position: 'absolute',
    bottom: -24,
    left: 18,
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 4px 8px rgba(0,0,0,0.25)',
    elevation: 6,
  },
  body: { padding: 18, paddingTop: 32 },
  title: { fontSize: 20, fontWeight: '900', letterSpacing: -0.3 },
  desc: { marginTop: 6, fontSize: 14, lineHeight: 21 },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  addTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  addTagText: { fontSize: 14, fontWeight: '800' },
  detailRoot: { flex: 1 },
  detailHero: { height: 280, position: 'relative' },
  detailHeroImg: { width: '100%', height: 280 },
  detailClose: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailHeroText: { position: 'absolute', left: 20, right: 20, bottom: 18, flexDirection: 'row', alignItems: 'center', gap: 12 },
  detailIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  detailTitle: { color: '#fff', fontSize: 24, fontWeight: '900', flex: 1 },
  detailBody: { paddingHorizontal: 20, paddingTop: 8, gap: 14 },
  detailLead: { fontSize: 17, lineHeight: 26, fontWeight: '600', letterSpacing: -0.2 },
  detailSection: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 10,
  },
  detailSectionTitle: { fontSize: 15, fontWeight: '900', letterSpacing: 0.2, textTransform: 'uppercase' },
  detailParagraph: { fontSize: 15, lineHeight: 23 },
  detailBulletRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingTop: 2 },
  detailBulletDot: { width: 6, height: 6, borderRadius: 999, marginTop: 7 },
  detailBulletText: { flex: 1, fontSize: 15, lineHeight: 22, fontWeight: '500' },
  detailFooter: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  detailCta: { borderRadius: 16, overflow: 'hidden' },
  detailCtaGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 16 },
  detailCtaText: { color: '#fff', fontSize: 16, fontWeight: '900' },
});
