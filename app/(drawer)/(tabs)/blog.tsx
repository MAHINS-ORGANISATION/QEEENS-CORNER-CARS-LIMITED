import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import { BLOG_POSTS, type BlogPost } from '@/constants/blog-posts';
import { useAppTheme } from '@/contexts/app-theme-context';

export default function BlogScreen() {
  const { colors } = useAppTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState<BlogPost | null>(null);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Blog" subtitle="Practical notes from our forecourt." />
      <FlatList
        data={BLOG_POSTS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.duration(420).delay(Math.min(index * 60, 360))}>
            <Pressable
              onPress={() => setOpen(item)}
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
                  colors={[item.categoryColor + '88', 'transparent']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.imgOverlay}
                />
              </View>
              <View style={styles.body}>
                <View style={[styles.cat, { backgroundColor: item.categoryColor + '20' }]}>
                  <Text style={[styles.catText, { color: item.categoryColor }]}>{item.category}</Text>
                </View>
                <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.excerpt, { color: colors.textSecondary }]} numberOfLines={2}>
                  {item.excerpt}
                </Text>
                <View style={styles.meta}>
                  <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
                  <Text style={[styles.metaText, { color: colors.textSecondary }]}>{item.readTime}</Text>
                </View>
              </View>
            </Pressable>
          </Animated.View>
        )}
        ListFooterComponent={
          <Pressable onPress={() => router.back()} style={styles.back}>
            <Text style={[styles.backText, { color: colors.accent }]}>Close</Text>
          </Pressable>
        }
      />

      {/* ARTICLE SHEET */}
      <Modal visible={!!open} animationType="slide" transparent onRequestClose={() => setOpen(null)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.sheet, { backgroundColor: colors.surface, paddingBottom: insets.bottom + 16 }]}>
            {open?.image && (
              <View style={styles.sheetImgWrap}>
                <Image source={open.image} style={styles.sheetImg} contentFit="cover" />
                <LinearGradient
                  colors={['transparent', colors.surface]}
                  locations={[0.4, 1]}
                  style={styles.sheetImgFade}
                />
              </View>
            )}
            <View style={styles.sheetHeader}>
              <Animated.View entering={FadeInUp.duration(400)} style={{ flex: 1 }}>
                {open && (
                  <View style={[styles.cat, { backgroundColor: open.categoryColor + '20', marginBottom: 10 }]}>
                    <Text style={[styles.catText, { color: open.categoryColor }]}>{open.category}</Text>
                  </View>
                )}
                <Text style={[styles.sheetTitle, { color: colors.text }]}>{open?.title}</Text>
              </Animated.View>
              <Pressable onPress={() => setOpen(null)} hitSlop={12} style={styles.closeBtn}>
                <Ionicons name="close-circle" size={32} color={colors.textSecondary} />
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[styles.sheetBody, { color: colors.textSecondary }]}>{open?.body}</Text>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { padding: 16, gap: 16 },
  card: {
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0px 10px 20px rgba(0,0,0,0.08)',
    elevation: 4,
  },
  imgWrap: { position: 'relative' },
  img: { width: '100%', height: 170 },
  imgOverlay: { ...StyleSheet.absoluteFillObject, opacity: 0.3 },
  body: { padding: 16 },
  cat: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 8,
  },
  catText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
  title: { fontSize: 19, fontWeight: '900', letterSpacing: -0.3, lineHeight: 24 },
  excerpt: { marginTop: 8, fontSize: 14, lineHeight: 21 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  metaText: { fontSize: 12, fontWeight: '700' },
  back: { alignItems: 'center', padding: 16 },
  backText: { fontWeight: '800', fontSize: 15 },

  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  sheet: {
    maxHeight: '92%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  sheetImgWrap: { position: 'relative', height: 180 },
  sheetImg: { width: '100%', height: 180 },
  sheetImgFade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 100 },
  sheetHeader: { flexDirection: 'row', gap: 12, alignItems: 'flex-start', paddingHorizontal: 18, paddingTop: 4 },
  sheetTitle: { fontSize: 22, fontWeight: '900', letterSpacing: -0.4, lineHeight: 28 },
  closeBtn: { marginTop: 2 },
  sheetBody: { paddingHorizontal: 18, marginTop: 12, fontSize: 15, lineHeight: 24, paddingBottom: 16 },
});
