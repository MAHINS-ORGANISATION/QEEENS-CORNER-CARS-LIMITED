import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const DEFAULT_AVATAR = '👤';

export type UserProfile = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  notes: string;
  avatarEmoji: string;
};

const emptyProfile: UserProfile = {
  fullName: '',
  email: '',
  phone: '',
  city: '',
  notes: '',
  avatarEmoji: DEFAULT_AVATAR,
};

function isProfileComplete(p: UserProfile | null): boolean {
  if (!p) return false;
  return (
    p.fullName.trim().length > 0 &&
    p.email.trim().length > 0 &&
    p.phone.trim().length > 0
  );
}

type ProfileContextValue = {
  isReady: boolean;
  profile: UserProfile | null;
  hasCompleteProfile: boolean;
  saveProfile: (p: UserProfile) => Promise<void>;
  clearProfile: () => Promise<void>;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const saveProfile = useCallback(async (p: UserProfile) => {
    setProfile(p);
  }, []);

  const clearProfile = useCallback(async () => {
    setProfile(null);
  }, []);

  const hasCompleteProfile = isProfileComplete(profile);

  const value = useMemo(
    () => ({ isReady, profile, hasCompleteProfile, saveProfile, clearProfile }),
    [isReady, profile, hasCompleteProfile, saveProfile, clearProfile],
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
