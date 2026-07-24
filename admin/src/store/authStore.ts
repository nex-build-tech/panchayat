import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/@types/api';

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  setAuth: (user: User, token: string, refreshToken?: string | null) => void;
  logout: () => void;
  getRole: () => 'super_admin' | 'gp_admin' | null;
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,

      setAuth: (user: User, token: string, refreshToken?: string | null) =>
        set({ user, token, refreshToken: refreshToken ?? null, isAuthenticated: true }),

      logout: () =>
        set({ user: null, token: null, refreshToken: null, isAuthenticated: false }),

      getRole: () => get().user?.role ?? null,
    }),
    {
      name: 'admin-auth',
    },
  ),
);
