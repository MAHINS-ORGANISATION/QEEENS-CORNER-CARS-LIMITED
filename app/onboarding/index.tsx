import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { AppImages } from '@/constants/app-images';
import { useAppTheme } from '@/contexts/app-theme-context';
import { useOnboarding } from '@/contexts/onboarding-context';

const SLIDES = [
  {
    key: '1',
    icon: 'car-sport' as const,
    iconGradient: ['#667eea', '#764ba2'] as [string, string],
    title: 'Curated vehicles',
    body: 'Discover hand-selected used cars and light commercials — each one inspected and presented with total honesty.',
    image: AppImages.onboarding1,
    badge: 'BROWSE',
  },
  {
    key: '2',
    icon: 'document-text' as const,
    iconGradient: ['#f093fb', '#f5576c'] as [string, string],
    title: 'Order like a pro',
    body: 'Build a request, confirm, and receive a polished PDF instantly. Then connect with our team in one tap.',
    image: AppImages.onboarding2,
    badge: 'ORDER',
  },
  {
    key: '3',
    icon: 'shield-checkmark' as const,
    iconGradient: ['#43e97b', '#38f9d7'] as [string, string],
    title: 'Privacy by design',
    body: 'Zero permissions. Zero data collection. Your profile and orders stay on this device — entirely yours.',
    image: AppImages.onboarding3,
    badge: 'SECURE',
  },
];

export default function OnboardingScreen() {
  const { colors, resolved } = useAppTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { completeOnboarding } = useOnboarding();
  const { width, height } = useWindowDimensions();
  const [page, setPage] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = e.nativeEvent.contentOffset.x;
    setPage(Math.round(x / width));
  }, []);

  const finishOnboarding = async () => {
    if (isFinishing) return;
    setIsFinishing(true);
    try {
      await completeOnboarding();
      router.replace('/');
    } catch {
      Alert.alert(
        'Unable to continue',
        'Something went wrong while saving onboarding progress. Please try again.',
      );
    } finally {
      setIsFinishing(false);
    }
  };

  const goNext = () => {
    if (isFinishing) return;
    if (page < SLIDES.length - 1) {
      scrollRef.current?.scrollTo({ x: (page + 1) * width, animated: true });
    } else {
      void finishOnboarding();
    }
  };

  const skip = () => {
    if (isFinishing) return;
    void finishOnboarding();
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        scrollEnabled={!isFinishing}
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        onScroll={onScroll}
        scrollEventThrottle={16}>
        {SLIDES.map((s) => (
          <View key={s.key} style={{ width, height }}>
            <Image source={s.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
            <LinearGradient
              colors={
                resolved === 'dark'
                  ? ['rgba(14,12,16,0.15)', 'rgba(14,12,16,0.6)', 'rgba(14,12,16,0.97)']
                  : ['rgba(248,246,241,0.1)', 'rgba(248,246,241,0.55)', 'rgba(248,246,241,0.98)']
              }
              locations={[0, 0.45, 0.72]}
              style={StyleSheet.absoluteFillObject}
            />

            <View style={[styles.slideContent, { paddingBottom: 180 + insets.bottom }]}>
              <Animated.View entering={ZoomIn.duration(600).delay(100)}>
                <LinearGradient
                  colors={s.iconGradient}
                  style={styles.iconCircle}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}>
                  <Ionicons name={s.icon} size={36} color="#fff" />
                </LinearGradient>
              </Animated.View>

              <Animated.View entering={FadeInUp.duration(600).delay(200)}>
                <View style={[styles.badge, { backgroundColor: s.iconGradient[0] + '22' }]}>
                  <Text style={[styles.badgeText, { color: s.iconGradient[0] }]}>{s.badge}</Text>
                </View>
              </Animated.View>

              <Animated.View entering={FadeInDown.duration(600).delay(300)}>
                <Text style={[styles.slideTitle, { color: colors.text }]}>{s.title}</Text>
              </Animated.View>

              <Animated.View entering={FadeInDown.duration(600).delay(450)}>
                <Text style={[styles.slideBody, { color: colors.textSecondary }]}>{s.body}</Text>
              </Animated.View>
            </View>
          </View>
        ))}
      </ScrollView>

      <Pressable
        onPress={skip}
        disabled={isFinishing}
        style={[
          styles.skipBtn,
          { top: 16 + insets.top, opacity: isFinishing ? 0.55 : 1 },
        ]}
        hitSlop={14}>
        <Text style={[styles.skip, { color: colors.textSecondary }]}>Skip</Text>
      </Pressable>

      <View style={[styles.footer, { paddingBottom: 32 + insets.bottom }]}>
        <View style={styles.dots}>
          {SLIDES.map((s, i) => (
            <Animated.View
              key={i}
              entering={ZoomIn.duration(400).delay(i * 80)}
              style={[
                styles.dot,
                {
                  backgroundColor: i === page ? s.iconGradient[0] : colors.border,
                  width: i === page ? 28 : 10,
                  opacity: i === page ? 1 : 0.5,
                },
              ]}
            />
          ))}
        </View>

        <Pressable
          onPress={goNext}
          disabled={isFinishing}
          style={({ pressed }) => [
            styles.cta,
            { opacity: isFinishing ? 0.8 : pressed ? 0.92 : 1 },
          ]}>
          <LinearGradient
            colors={SLIDES[page]?.iconGradient ?? ['#667eea', '#764ba2']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.ctaGradient}>
            {isFinishing ? (
              <>
                <ActivityIndicator color="#fff" />
                <Text style={styles.ctaText}>Preparing your app...</Text>
              </>
            ) : (
              <>
                <Text style={styles.ctaText}>
                  {page === SLIDES.length - 1 ? "Let's go" : 'Continue'}
                </Text>
                <View style={styles.ctaArrow}>
                  <Ionicons name="arrow-forward" size={20} color="#fff" />
                </View>
              </>
            )}
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  skipBtn: {
    position: 'absolute',
    right: 24,
    zIndex: 10,
    elevation: 10,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  skip: { fontSize: 14, fontWeight: '700' },
  slideContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 28,
    gap: 16,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.8,
  },
  slideTitle: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
    lineHeight: 40,
  },
  slideBody: {
    fontSize: 17,
    lineHeight: 26,
    fontWeight: '500',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10,
    elevation: 10,
    paddingHorizontal: 28,
    gap: 20,
  },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, alignItems: 'center' },
  dot: { height: 10, borderRadius: 999 },
  cta: { borderRadius: 18, overflow: 'hidden' },
  ctaGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 12,
    borderRadius: 18,
  },
  ctaText: { color: '#fff', fontWeight: '900', fontSize: 17, letterSpacing: 0.3 },
  ctaArrow: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
