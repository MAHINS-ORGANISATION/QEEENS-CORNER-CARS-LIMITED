import { Redirect } from 'expo-router';
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/contexts/app-theme-context';
import { useOnboarding } from '@/contexts/onboarding-context';

export default function Index() {
  const { isReady, isComplete } = useOnboarding();
  const { colors } = useAppTheme();

  if (!isReady) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!isComplete) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(drawer)/(tabs)" />;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
