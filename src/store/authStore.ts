import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type UserRole = 'citizen' | 'staff' | 'admin';

export interface User {
  id: string;
  name: string;
  mobile: string;
  role: UserRole;
  village: string;
  taluka: string;
  district: string;
  ward?: string;
  aadhaarLast4?: string;
  avatarUrl?: string;
  isVerified: boolean;
  createdAt: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  isLoading: boolean;
  hasCompletedProfile: boolean;
  hasSeenVillageBanner: boolean;

  // Actions
  setUser: (user: User) => void;
  setTokens: (token: string, refreshToken: string) => void;
  setOnboarded: () => void;
  updateUser: (partial: Partial<User>) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  completeProfile: (user: User) => void;
  markVillageBannerSeen: () => void;
  setAuthenticated: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,
      isOnboarded: false,
      isLoading: false,
      hasCompletedProfile: false,
      hasSeenVillageBanner: false,

      setUser: (user) =>
        set({ user, isAuthenticated: true }),

      setTokens: (token, refreshToken) =>
        set({ token, refreshToken }),

      setOnboarded: () =>
        set({ isOnboarded: true }),

      updateUser: (partial) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...partial } : null,
        })),

      // Full logout — clears all state so user goes through onboarding again
      logout: () =>
        set({
          user: null,
          token: null,
          refreshToken: null,
          isAuthenticated: false,
          hasCompletedProfile: false,
          hasSeenVillageBanner: false,
        }),

      setLoading: (isLoading) => set({ isLoading }),

      completeProfile: (user) =>
        set({ user, isAuthenticated: true, hasCompletedProfile: true }),

      markVillageBannerSeen: () =>
        set({ hasSeenVillageBanner: true }),

      setAuthenticated: () =>
        set({ isAuthenticated: true }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
        isOnboarded: state.isOnboarded,
        hasCompletedProfile: state.hasCompletedProfile,
        hasSeenVillageBanner: state.hasSeenVillageBanner,
      }),
    }
  )
);
