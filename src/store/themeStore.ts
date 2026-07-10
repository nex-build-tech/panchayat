import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppTheme } from '@theme/index';
import type { LanguageCode } from '@translations/index';
import type { ColorThemeKey } from '@theme/colorThemes';

interface ThemeState {
  theme: AppTheme;
  language: LanguageCode;
  isDark: boolean;
  colorTheme: ColorThemeKey;

  setTheme: (theme: AppTheme) => void;
  setLanguage: (lang: LanguageCode) => void;
  setIsDark: (isDark: boolean) => void;
  toggleTheme: () => void;
  setColorTheme: (colorTheme: ColorThemeKey) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      language: 'mr',
      isDark: false,
      colorTheme: 'forestGreen',

      setTheme: (theme) => set({ theme }),

      setLanguage: (language) => set({ language }),

      setIsDark: (isDark) => set({ isDark }),

      toggleTheme: () => {
        const current = get().theme;
        const next: AppTheme = current === 'dark' ? 'light' : 'dark';
        set({ theme: next, isDark: next === 'dark' });
      },

      setColorTheme: (colorTheme) => set({ colorTheme }),
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
