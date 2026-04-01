import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import * as Linking from 'expo-linking';
import * as Haptics from 'expo-haptics';
import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { AppImages } from '@/constants/app-images';
import { CONTACT_FAQ } from '@/constants/contact-faq';
import { COMPANY } from '@/constants/company';
import { useAppTheme } from '@/contexts/app-theme-context';

function openMail() {
  Linking.openURL(`mailto:${COMPANY.email}`).catch(() => {});
}

export default function ContactScreen() {
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  const compact = width < 380;
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const toggleFaq = useCallback(
    (id: string) => {
      Haptics.selectionAsync();
      setOpenFaqId((prev) => (prev === id ? null : id));
    },
    [],
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Contact" subtitle="We reply by email — no phone line in the app." />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Animated.View entering={FadeInDown.duration(500)}>
          <View style={styles.heroWrap}>
            <Image source={AppImages.contactHero} style={styles.heroImg} contentFit="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.85)']}
              locations={[0.2, 1]}
              style={styles.heroGrad}
            />
            <View style={styles.heroInner}>
              <Text style={styles.heroCompany}>{COMPANY.legalName}</Text>
              <Text style={styles.heroTag}>{COMPANY.tagline}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Opening hours */}
        <Animated.View entering={FadeInUp.duration(450).delay(80)}>
          <View style={[styles.hoursCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={styles.hoursHeader}>
              <LinearGradient colors={['#667eea', '#764ba2']} style={styles.hoursIconWrap}>
                <Ionicons name="time" size={22} color="#fff" />
              </LinearGradient>
              <View style={styles.hoursHeaderText}>
                <Text style={[styles.hoursTitle, { color: colors.text }]}>Opening hours</Text>
                <Text style={[styles.hoursSubtitle, { color: colors.textSecondary }]}>
                  When we aim to respond to emails
                </Text>
              </View>
            </View>
            <View style={styles.hoursRows}>
              {COMPANY.openingHours.map((row, i) => (
                <View
                  key={row.day}
                  style={[
                    styles.hoursRow,
                    i < COMPANY.openingHours.length - 1 && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
                  ]}>
                  <Text style={[styles.hoursDay, { color: colors.text }]}>{row.day}</Text>
                  <Text style={[styles.hoursTime, { color: colors.accent }]}>{row.time}</Text>
                </View>
              ))}
            </View>
          </View>
        </Animated.View>

        {/* Email — only contact method */}
        <Animated.View entering={FadeInUp.duration(450).delay(140)}>
          <Pressable
            onPress={openMail}
            style={({ pressed }) => [
              styles.emailCard,
              { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.96 : 1 },
            ]}>
            <LinearGradient colors={['#f093fb', '#f5576c']} style={styles.emailIcon}>
              <Ionicons name="mail" size={26} color="#fff" />
            </LinearGradient>
            <View style={styles.emailText}>
              <Text style={[styles.emailLabel, { color: colors.textSecondary }]}>Email</Text>
              <Text style={[styles.emailValue, { color: colors.text }]}>{COMPANY.email}</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={colors.textSecondary} />
          </Pressable>
        </Animated.View>

        {/* Written CTA */}
        <Animated.View entering={FadeInUp.duration(450).delay(200)}>
          <Pressable onPress={openMail} style={({ pressed }) => [styles.writeBtnWrap, { opacity: pressed ? 0.92 : 1 }]}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.writeBtnGrad}>
              <Ionicons name="create-outline" size={22} color="#fff" />
              <Text style={styles.writeBtnText}>Write to us</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </LinearGradient>
          </Pressable>
        </Animated.View>

        {/* FAQ */}
        <Animated.View entering={FadeInDown.duration(450).delay(260)}>
          <Text style={[styles.faqSectionTitle, { color: colors.text }]}>Frequently asked questions</Text>
          <Text style={[styles.faqSectionSub, { color: colors.textSecondary }]}>
            Tap a question to read the answer.
          </Text>
          <View style={styles.faqList}>
            {CONTACT_FAQ.map((item, index) => {
              const open = openFaqId === item.id;
              return (
                <Animated.View
                  key={item.id}
                  entering={ZoomIn.duration(350).delay(Math.min(index * 50, 300))}>
                  <Pressable
                    onPress={() => toggleFaq(item.id)}
                    style={[
                      styles.faqCard,
                      { backgroundColor: colors.surface, borderColor: open ? colors.accent : colors.border },
                    ]}>
                    <View style={styles.faqCardTop}>
                      <Text style={[styles.faqQ, { color: colors.text }]}>{item.question}</Text>
                      <Ionicons
                        name={open ? 'chevron-up' : 'chevron-down'}
                        size={22}
                        color={colors.accent}
                      />
                    </View>
                    {open ? (
                      <Text style={[styles.faqA, { color: colors.textSecondary }]}>{item.answer}</Text>
                    ) : null}
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
        </Animated.View>

        {/* Privacy note */}
        <Animated.View entering={FadeInDown.duration(450).delay(320)}>
          <LinearGradient
            colors={['#43e97b18', '#38f9d718']}
            style={[styles.privacy, { borderColor: colors.border }]}>
            <Ionicons name="shield-checkmark" size={22} color="#43e97b" />
            <Text style={[styles.privacyText, { color: colors.textSecondary }]}>
              Contact is by email only. We do not collect analytics or store personal data in the app.
            </Text>
          </LinearGradient>
        </Animated.View>

        <View style={{ height: compact ? 12 : 24 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 24 },

  heroWrap: {
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 16,
    height: 180,
    position: 'relative',
  },
  heroImg: { ...StyleSheet.absoluteFillObject },
  heroGrad: { ...StyleSheet.absoluteFillObject },
  heroInner: { position: 'absolute', left: 18, right: 18, bottom: 18 },
  heroCompany: { color: '#fff', fontSize: 20, fontWeight: '900', letterSpacing: -0.3 },
  heroTag: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 6, fontWeight: '500', lineHeight: 20 },

  hoursCard: {
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 18,
    marginBottom: 14,
  },
  hoursHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14 },
  hoursIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hoursHeaderText: { flex: 1 },
  hoursTitle: { fontSize: 18, fontWeight: '900', letterSpacing: -0.3 },
  hoursSubtitle: { marginTop: 4, fontSize: 13, lineHeight: 18 },
  hoursRows: { gap: 0 },
  hoursRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  hoursDay: { fontSize: 14, fontWeight: '700', flex: 1 },
  hoursTime: { fontSize: 14, fontWeight: '800' },

  emailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    marginBottom: 14,
    gap: 14,
  },
  emailIcon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emailText: { flex: 1 },
  emailLabel: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
  emailValue: { marginTop: 4, fontSize: 16, fontWeight: '800' },

  writeBtnWrap: { borderRadius: 18, overflow: 'hidden', marginBottom: 22 },
  writeBtnGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  writeBtnText: { color: '#fff', fontSize: 17, fontWeight: '900', letterSpacing: 0.2 },

  faqSectionTitle: { fontSize: 22, fontWeight: '900', letterSpacing: -0.4, marginBottom: 6 },
  faqSectionSub: { fontSize: 14, lineHeight: 20, marginBottom: 14 },
  faqList: { gap: 10 },
  faqCard: {
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
  },
  faqCardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  faqQ: { flex: 1, fontSize: 15, fontWeight: '800', lineHeight: 21 },
  faqA: { marginTop: 12, fontSize: 14, lineHeight: 22 },

  privacy: {
    flexDirection: 'row',
    gap: 14,
    padding: 16,
    borderRadius: 18,
    borderWidth: StyleSheet.hairlineWidth,
    alignItems: 'center',
    marginTop: 8,
  },
  privacyText: { flex: 1, fontSize: 13, lineHeight: 19 },
});
