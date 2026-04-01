import { DarkTheme, DefaultTheme, ThemeProvider as NavThemeProvider } from '@react-navigation/native';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import { QueenPalette, type QueenColors } from '@/constants/queen-theme';

type Pref = 'system' | 'light' | 'dark';

type AppThemeContextValue = {
  isReady: boolean;
  preference: Pref;
  resolved: 'light' | 'dark';
  setPreference: (p: Pref) => Promise<void>;
  colors: QueenColors;
};

const AppThemeContext = createContext<AppThemeContextValue | null>(null);

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useSystemColorScheme();
  const [isReady, setIsReady] = useState(false);
  const [preference, setPrefState] = useState<Pref>('system');

  useEffect(() => {
    setIsReady(true);
  }, []);

  const resolved: 'light' | 'dark' =
    preference === 'system' ? (system === 'dark' ? 'dark' : 'light') : preference;

  const setPreference = useCallback(async (p: Pref) => {
    setPrefState(p);
  }, []);

  const colors = QueenPalette[resolved];

  const navTheme = useMemo(() => {
    const base = resolved === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.accent,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.accent,
      },
    };
  }, [resolved, colors]);

  const value = useMemo(
    () => ({ isReady, preference, resolved, setPreference, colors }),
    [isReady, preference, resolved, setPreference, colors],
  );

  return (
    <AppThemeContext.Provider value={value}>
      <NavThemeProvider value={navTheme}>{children}</NavThemeProvider>
    </AppThemeContext.Provider>
  );
}

export function useAppTheme() {
  const ctx = useContext(AppThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within AppThemeProvider');
  return ctx;
}
