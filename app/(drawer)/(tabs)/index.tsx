import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, { FadeInDown, FadeInLeft, FadeInRight, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { AppImages } from '@/constants/app-images';
import { BLOG_POSTS } from '@/constants/blog-posts';
import { COMPANY } from '@/constants/company';
import { SERVICES } from '@/constants/services-catalog';
import { VEHICLES } from '@/constants/vehicles';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useCart } from '@/contexts/cart-context';

type QuickAction = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  route: string;
  gradient: [string, string];
};

const QUICK_ACTIONS: QuickAction[] = [
  { icon: 'car-sport', label: 'Vehicles', route: '/vehicles', gradient: ['#667eea', '#764ba2'] },
  { icon: 'construct', label: 'Services', route: '/services', gradient: ['#f093fb', '#f5576c'] },
  { icon: 'bag-handle', label: 'Order', route: '/order', gradient: ['#4facfe', '#00f2fe'] },
  { icon: 'chatbubble-ellipses', label: 'Contact', route: '/contact', gradient: ['#43e97b', '#38f9d7'] },
];

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const { addVehicle, addService, hasVehicle, hasService } = useCart();
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(width * 0.78, 420);
  const blogWidth = Math.min(width * 0.72, 360);
  const featured = VEHICLES.slice(0, 3);
  const featuredServices = SERVICES.slice(0, 3);
  const blogCards = BLOG_POSTS.slice(0, 2);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="QEEENS CORNER CARS LIMITED" subtitle={COMPANY.tagline} />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* HERO */}
        <Animated.View entering={FadeInDown.duration(600).delay(60)}>
          <View style={styles.heroWrap}>
            <Image source={AppImages.homeHero} style={styles.heroImg} contentFit="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.15)', 'rgba(0,0,0,0.92)']}
              locations={[0, 0.35, 0.85]}
              style={styles.heroGrad}
            />
            <View style={styles.heroInner}>
              <View style={styles.heroTag}>
                <View style={[styles.heroDot, { backgroundColor: '#43e97b' }]} />
                <Text style={styles.heroTagText}>Open now</Text>
              </View>
              <Text style={styles.heroTitle}>Drive something{'\n'}that feels right.</Text>
              <Text style={styles.heroBody}>
                Curated used cars & light vehicles — inspected, presented honestly, ready for you.
              </Text>
              <View style={styles.heroActions}>
                <Pressable
                  onPress={() => router.push('/vehicles')}
                  style={({ pressed }) => [styles.heroBtn, { opacity: pressed ? 0.9 : 1 }]}>
                  <LinearGradient
                    colors={['#667eea', '#764ba2']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.heroBtnGrad}>
                    <Ionicons name="arrow-forward" size={18} color="#fff" />
                    <Text style={styles.heroBtnText}>Browse vehicles</Text>
                  </LinearGradient>
                </Pressable>
                <Pressable
                  onPress={() => router.push('/order')}
                  style={({ pressed }) => [
                    styles.heroGhost,
                    { opacity: pressed ? 0.85 : 1 },
                  ]}>
                  <Text style={styles.heroGhostText}>Review order</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* QUICK ACTIONS */}
        <SectionTitle title="Quick actions" colors={colors} delay={100} />
        <Animated.View entering={FadeInDown.duration(500).delay(150)}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickRow}>
            {QUICK_ACTIONS.map((a, i) => (
              <Animated.View key={a.label} entering={ZoomIn.duration(400).delay(180 + i * 60)}>
                <Pressable
                  onPress={() => router.push(a.route as any)}
                  style={({ pressed }) => [styles.quickCard, { opacity: pressed ? 0.9 : 1 }]}>
                  <LinearGradient
                    colors={a.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.quickIcon}>
                    <Ionicons name={a.icon} size={24} color="#fff" />
                  </LinearGradient>
                  <Text style={[styles.quickLabel, { color: colors.text }]}>{a.label}</Text>
                </Pressable>
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* FEATURED VEHICLES */}
        <SectionTitle title="Featured vehicles" colors={colors} delay={220} />
        <Text style={[styles.sectionSub, { color: colors.textSecondary }]}>
          A snapshot of what is on the forecourt right now.
        </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizList}
          snapToInterval={cardWidth + 14}
          decelerationRate="fast">
          {featured.map((v, i) => {
            const inCart = hasVehicle(v.id);
            return (
              <Animated.View key={v.id} entering={FadeInRight.duration(480).delay(260 + i * 80)}>
              <Pressable
                onPress={() => addVehicle(v.id, v.title)}
                disabled={inCart}
                style={({ pressed }) => [
                  styles.vCard,
                  {
                    width: cardWidth,
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    opacity: pressed ? 0.96 : 1,
                  },
                ]}>
                <View style={styles.vImgWrap}>
                  <Image source={v.image} style={styles.vImg} contentFit="cover" />
                  <LinearGradient
                    colors={[...v.accentGradient, 'transparent']}
                    start={{ x: 0, y: 1 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.vImgOverlay}
                  />
                  <View style={styles.vBadge}>
                    <Text style={styles.vBadgeText}>{v.year}</Text>
                  </View>
                </View>
                <View style={styles.vBody}>
                  <Text style={[styles.vTitle, { color: colors.text }]}>{v.title}</Text>
                  <Text style={[styles.vSub, { color: colors.textSecondary }]}>{v.subtitle}</Text>
                  <View style={styles.vMeta}>
                    <View style={[styles.vChip, { backgroundColor: colors.surfaceMuted }]}>
                      <Ionicons name="speedometer-outline" size={12} color={colors.accent} />
                      <Text style={[styles.vChipText, { color: colors.textSecondary }]}>{v.mileage}</Text>
                    </View>
                    <View style={[styles.vChip, { backgroundColor: colors.surfaceMuted }]}>
                      <Ionicons name="flame-outline" size={12} color={colors.accent} />
                      <Text style={[styles.vChipText, { color: colors.textSecondary }]}>{v.fuel}</Text>
                    </View>
                  </View>
                  <View style={[styles.vCta, { borderColor: colors.border }]}>
                    <Ionicons
                      name={inCart ? 'checkmark-circle' : 'add-circle'}
                      size={18}
                      color={inCart ? '#22c55e' : colors.accent}
                    />
                    <Text style={[styles.vCtaText, { color: inCart ? '#22c55e' : colors.accent }]}>
                      {inCart ? 'In cart' : 'Add to order'}
                    </Text>
                  </View>
                </View>
              </Pressable>
              </Animated.View>
            );
          })}
        </ScrollView>

        {/* FEATURED SERVICES */}
        <SectionTitle title="Featured services" colors={colors} delay={380} />
        <Text style={[styles.sectionSub, { color: colors.textSecondary }]}>
          Professional support at every stage of your journey.
        </Text>
        {featuredServices.map((s, i) => {
          const inCart = hasService(s.id);
          return (
            <Animated.View key={s.id} entering={FadeInLeft.duration(450).delay(420 + i * 70)}>
            <Pressable
              onPress={() => addService(s.id, s.title)}
              disabled={inCart}
              style={({ pressed }) => [
                styles.sCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  opacity: pressed ? 0.95 : 1,
                },
              ]}>
              <LinearGradient
                colors={s.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.sIcon}>
                <Ionicons name={s.icon as any} size={22} color="#fff" />
              </LinearGradient>
              <View style={styles.sText}>
                <Text style={[styles.sTitle, { color: colors.text }]}>{s.title}</Text>
                <Text style={[styles.sDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                  {s.description}
                </Text>
              </View>
              <Ionicons
                name={inCart ? 'checkmark-circle' : 'add-circle'}
                size={26}
                color={inCart ? '#22c55e' : colors.accent}
              />
            </Pressable>
            </Animated.View>
          );
        })}

        {/* BLOG */}
        <SectionTitle title="From the blog" colors={colors} delay={560} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizList}>
          {blogCards.map((b, i) => (
            <Animated.View key={b.id} entering={FadeInRight.duration(450).delay(600 + i * 80)}>
              <Pressable
                onPress={() => router.push('/blog')}
                style={({ pressed }) => [
                  styles.bCard,
                  {
                    width: blogWidth,
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    opacity: pressed ? 0.96 : 1,
                  },
                ]}>
                <Image source={b.image} style={styles.bImg} contentFit="cover" />
                <View style={styles.bBody}>
                  <View style={[styles.bCat, { backgroundColor: b.categoryColor + '20' }]}>
                    <Text style={[styles.bCatText, { color: b.categoryColor }]}>{b.category}</Text>
                  </View>
                  <Text style={[styles.bTitle, { color: colors.text }]} numberOfLines={2}>{b.title}</Text>
                  <Text style={[styles.bExcerpt, { color: colors.textSecondary }]} numberOfLines={2}>{b.excerpt}</Text>
                  <View style={styles.bFooter}>
                    <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                    <Text style={[styles.bTime, { color: colors.textSecondary }]}>{b.readTime}</Text>
                  </View>
                </View>
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>

        {/* TRUST BANNER */}
        <Animated.View entering={FadeInDown.duration(500).delay(700)}>
          <LinearGradient
            colors={['#667eea22', '#764ba222']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.trust, { borderColor: colors.border }]}>
            <View style={styles.trustIcon}>
              <Ionicons name="shield-checkmark" size={24} color="#667eea" />
            </View>
            <View style={styles.trustText}>
              <Text style={[styles.trustTitle, { color: colors.text }]}>Your privacy matters</Text>
              <Text style={[styles.trustBody, { color: colors.textSecondary }]}>
                No permissions requested. No personal data collected or stored by the app.
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

function SectionTitle({ title, colors, delay }: { title: string; colors: any; delay: number }) {
  return (
    <Animated.View entering={FadeInDown.duration(400).delay(delay)}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingBottom: 20 },

  // HERO
  heroWrap: {
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 24,
    overflow: 'hidden',
    minHeight: 380,
  },
  heroImg: { ...StyleSheet.absoluteFillObject },
  heroGrad: { ...StyleSheet.absoluteFillObject },
  heroInner: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 22 },
  heroTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  heroDot: { width: 8, height: 8, borderRadius: 999 },
  heroTagText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  heroTitle: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: -0.8,
    lineHeight: 36,
  },
  heroBody: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
  },
  heroActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 18 },
  heroBtn: { borderRadius: 14, overflow: 'hidden' },
  heroBtnGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 14,
  },
  heroBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  heroGhost: {
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  heroGhostText: { color: '#fff', fontWeight: '700', fontSize: 15 },

  // QUICK ACTIONS
  quickRow: { paddingHorizontal: 16, gap: 14, paddingVertical: 4 },
  quickCard: { alignItems: 'center', gap: 10, width: 78 },
  quickIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: { fontSize: 12, fontWeight: '700', textAlign: 'center' },

  // SECTION
  sectionTitle: {
    marginTop: 28,
    marginHorizontal: 20,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  sectionSub: {
    marginHorizontal: 20,
    marginTop: 6,
    marginBottom: 14,
    fontSize: 14,
    lineHeight: 20,
  },

  // HORIZONTAL LISTS
  horizList: { paddingHorizontal: 16, gap: 14, paddingBottom: 4 },

  // FEATURED VEHICLE CARD
  vCard: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0px 12px 20px rgba(0,0,0,0.10)',
    elevation: 5,
  },
  vImgWrap: { position: 'relative' },
  vImg: { width: '100%', height: 180 },
  vImgOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 80,
    opacity: 0.35,
  },
  vBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  vBadgeText: { color: '#fff', fontSize: 12, fontWeight: '800' },
  vBody: { padding: 16 },
  vTitle: { fontSize: 19, fontWeight: '900', letterSpacing: -0.3 },
  vSub: { marginTop: 4, fontSize: 13, lineHeight: 18 },
  vMeta: { flexDirection: 'row', gap: 8, marginTop: 12 },
  vChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  vChipText: { fontSize: 11, fontWeight: '700' },
  vCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 14,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  vCtaText: { fontWeight: '800', fontSize: 14 },

  // FEATURED SERVICE
  sCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 18,
    padding: 16,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    boxShadow: '0px 6px 12px rgba(0,0,0,0.06)',
    elevation: 2,
  },
  sIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sText: { flex: 1 },
  sTitle: { fontSize: 16, fontWeight: '800' },
  sDesc: { marginTop: 3, fontSize: 13, lineHeight: 18 },

  // BLOG
  bCard: {
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0px 8px 16px rgba(0,0,0,0.08)',
    elevation: 3,
  },
  bImg: { width: '100%', height: 130 },
  bBody: { padding: 14 },
  bCat: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginBottom: 8,
  },
  bCatText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.3, textTransform: 'uppercase' },
  bTitle: { fontSize: 16, fontWeight: '800', letterSpacing: -0.2, lineHeight: 21 },
  bExcerpt: { marginTop: 6, fontSize: 13, lineHeight: 18 },
  bFooter: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 },
  bTime: { fontSize: 12, fontWeight: '600' },

  // TRUST
  trust: {
    marginHorizontal: 16,
    marginTop: 14,
    padding: 18,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
  },
  trustIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(102,126,234,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustText: { flex: 1 },
  trustTitle: { fontSize: 16, fontWeight: '800' },
  trustBody: { marginTop: 4, fontSize: 13, lineHeight: 18 },
});
