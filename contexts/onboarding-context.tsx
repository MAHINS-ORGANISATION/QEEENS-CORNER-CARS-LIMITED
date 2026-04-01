import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type OnboardingContextValue = {
  isReady: boolean;
  isComplete: boolean;
  completeOnboarding: () => Promise<void>;
  resetOnboarding: () => Promise<void>;
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const completeOnboarding = useCallback(async () => {
    setIsComplete(true);
  }, []);

  const resetOnboarding = useCallback(async () => {
    setIsComplete(false);
  }, []);

  const value = useMemo(
    () => ({ isReady, isComplete, completeOnboarding, resetOnboarding }),
    [isReady, isComplete, completeOnboarding, resetOnboarding],
  );

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error('useOnboarding must be used within OnboardingProvider');
  return ctx;
}
