import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppThemeProvider, useAppTheme } from '@/contexts/app-theme-context';
import { CartProvider } from '@/contexts/cart-context';
import { OnboardingProvider } from '@/contexts/onboarding-context';
import { OrdersProvider } from '@/contexts/orders-context';
import { ProfileProvider } from '@/contexts/profile-context';

export const unstable_settings = {
  initialRouteName: 'index',
};

function RootStatusBar() {
  const { resolved } = useAppTheme();
  return <StatusBar style={resolved === 'dark' ? 'light' : 'dark'} />;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <OnboardingProvider>
          <AppThemeProvider>
            <ProfileProvider>
              <OrdersProvider>
                <CartProvider>
                  <Stack screenOptions={{ headerShown: false }}>
                    <Stack.Screen name="index" />
                    <Stack.Screen
                      name="onboarding"
                      options={{ animation: 'fade', gestureEnabled: false }}
                    />
                    <Stack.Screen name="(drawer)" />
                  </Stack>
                  <RootStatusBar />
                </CartProvider>
              </OrdersProvider>
            </ProfileProvider>
          </AppThemeProvider>
        </OnboardingProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
