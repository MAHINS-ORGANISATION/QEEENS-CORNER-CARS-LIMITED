import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/queens/ScreenHeader';
import type { QueenColors } from '@/constants/queen-theme';
import { DEFAULT_AVATAR, useProfile, type UserProfile } from '@/contexts/profile-context';
import { useAppTheme } from '@/contexts/app-theme-context';

const EMOJIS = ['👤', '🧑', '👨', '👩', '🧔', '👱', '🙋', '🙂'];

export default function ProfileScreen() {
  const { colors } = useAppTheme();
  const { profile, saveProfile, clearProfile } = useProfile();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [avatarEmoji, setAvatarEmoji] = useState(DEFAULT_AVATAR);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName);
      setEmail(profile.email);
      setPhone(profile.phone);
      setCity(profile.city);
      setNotes(profile.notes);
      setAvatarEmoji(profile.avatarEmoji || DEFAULT_AVATAR);
    }
  }, [profile]);

  const onSave = async () => {
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      Alert.alert('Required', 'Please enter your full name, email, and phone.');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const next: UserProfile = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      notes: notes.trim(),
      avatarEmoji: avatarEmoji || DEFAULT_AVATAR,
    };
    await saveProfile(next);
    Alert.alert('Saved', 'Your profile is available for this session only.');
  };

  const onDelete = () => {
    Alert.alert(
      'Delete profile',
      'Clear your current profile details from this session? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await clearProfile();
            setFullName('');
            setEmail('');
            setPhone('');
            setCity('');
            setNotes('');
            setAvatarEmoji(DEFAULT_AVATAR);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView edges={['bottom']} style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Profile" subtitle="Session-only profile details — no persistent storage." />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 12 : 0}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 56 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
        showsVerticalScrollIndicator={false}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>Profile picture</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.emojiRow}>
          {EMOJIS.map((e) => (
            <Pressable
              key={e}
              onPress={() => {
                Haptics.selectionAsync();
                setAvatarEmoji(e);
              }}
              style={[
                styles.emojiBtn,
                {
                  borderColor: avatarEmoji === e ? colors.accent : colors.border,
                  backgroundColor: avatarEmoji === e ? colors.surfaceMuted : colors.surface,
                },
              ]}>
              <Text style={styles.emoji}>{e}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <Field label="Full name" value={fullName} onChangeText={setFullName} colors={colors} />
        <Field label="Email" value={email} onChangeText={setEmail} colors={colors} keyboardType="email-address" />
        <Field label="Phone" value={phone} onChangeText={setPhone} colors={colors} keyboardType="phone-pad" />
        <Field label="City / region" value={city} onChangeText={setCity} colors={colors} optional />
        <Text style={[styles.label, { color: colors.textSecondary }]}>Notes (optional)</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          placeholder="Anything we should know?"
          placeholderTextColor={colors.textSecondary}
          multiline
          style={[
            styles.input,
            {
              color: colors.text,
              borderColor: colors.border,
              backgroundColor: colors.surface,
            },
          ]}
        />

        <Pressable
          onPress={onSave}
          style={({ pressed }) => [
            styles.primary,
            { backgroundColor: colors.accent, opacity: pressed ? 0.92 : 1 },
          ]}>
          <Text style={styles.primaryText}>Save profile</Text>
        </Pressable>

        <Pressable
          onPress={onDelete}
          style={({ pressed }) => [
            styles.danger,
            { borderColor: colors.border, opacity: pressed ? 0.9 : 1 },
          ]}>
          <Ionicons name="trash-outline" size={20} color="#b00020" />
          <Text style={styles.dangerText}>Delete profile</Text>
        </Pressable>

        <Pressable onPress={() => router.back()} style={styles.back}>
          <Text style={[styles.backText, { color: colors.accent }]}>Close</Text>
        </Pressable>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function Field({
  label,
  value,
  onChangeText,
  colors,
  keyboardType,
  optional,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  colors: QueenColors;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  optional?: boolean;
}) {
  return (
    <>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        {label}
        {optional ? ' (optional)' : ''}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        placeholderTextColor={colors.textSecondary}
        style={[
          styles.inputSingle,
          {
            color: colors.text,
            borderColor: colors.border,
            backgroundColor: colors.surface,
          },
        ]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  scroll: { padding: 16 },
  label: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  emojiRow: { gap: 10, paddingVertical: 4, marginBottom: 8 },
  emojiBtn: {
    width: 56,
    height: 56,
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 28 },
  inputSingle: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  input: {
    minHeight: 88,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: 14,
    textAlignVertical: 'top',
    fontSize: 15,
    marginBottom: 8,
  },
  primary: {
    marginTop: 18,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryText: { color: '#1a1520', fontWeight: '900', fontSize: 16 },
  danger: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
  },
  dangerText: { color: '#b00020', fontWeight: '800', fontSize: 15 },
  back: { marginTop: 16, alignItems: 'center', padding: 8 },
  backText: { fontWeight: '700', fontSize: 15 },
});
