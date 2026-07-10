import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import mr from './mr.json';
import hi from './hi.json';
import en from './en.json';

export const LANGUAGES = {
  mr: { label: 'मराठी', nativeLabel: 'मराठी', flag: '🇮🇳' },
  hi: { label: 'हिंदी',  nativeLabel: 'हिंदी',  flag: '🇮🇳' },
  en: { label: 'English', nativeLabel: 'English', flag: '🇬🇧' },
} as const;

export type LanguageCode = keyof typeof LANGUAGES;

const resources = {
  mr: { translation: mr },
  hi: { translation: hi },
  en: { translation: en },
};

const getDeviceLanguage = (): LanguageCode => {
  const locale = Localization.getLocales()[0]?.languageCode ?? 'mr';
  if (locale in resources) return locale as LanguageCode;
  return 'mr';
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getDeviceLanguage(),
    fallbackLng: 'mr',
    interpolation: {
      escapeValue: false,
    },
    compatibilityJSON: 'v3',
  });

export default i18n;
export { i18n };
