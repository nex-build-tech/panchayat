import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Platform,
  StatusBar,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  useAnimatedScrollHandler,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '@store/authStore';
import { useTheme } from '@hooks/useTheme';
import { Button } from '@components/ui/Button';
import { LANGUAGES, type LanguageCode } from '@translations/index';
import { useThemeStore } from '@store/themeStore';
import i18n from '@translations/index';

const { width: SW, height: SH } = Dimensions.get('window');

interface Slide {
  id: string;
  titleKey: string;
  descKey: string;
  icon: string;
  gradient: string[];
}

const SLIDES: Slide[] = [
  {
    id: '1',
    titleKey: 'onboarding.slide1Title',
    descKey:  'onboarding.slide1Desc',
    icon:     'phone-portrait',
    gradient: ['#0F4C35', '#1a9f56'],
  },
  {
    id: '2',
    titleKey: 'onboarding.slide2Title',
    descKey:  'onboarding.slide2Desc',
    icon:     'document-text',
    gradient: ['#1d4ed8', '#3b82f6'],
  },
  {
    id: '3',
    titleKey: 'onboarding.slide3Title',
    descKey:  'onboarding.slide3Desc',
    icon:     'alert-circle',
    gradient: ['#d97706', '#fbbf24'],
  },
  {
    id: '4',
    titleKey: 'onboarding.slide4Title',
    descKey:  'onboarding.slide4Desc',
    icon:     'star',
    gradient: ['#7c3aed', '#a78bfa'],
  },
];

const LANG_OPTIONS: { code: LanguageCode; label: string; native: string }[] = [
  { code: 'mr', label: 'मराठी',   native: 'Marathi' },
  { code: 'hi', label: 'हिंदी',   native: 'Hindi'   },
  { code: 'en', label: 'English', native: 'English'  },
];

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius } = useTheme();
  const { setOnboarded } = useAuthStore();
  const { setLanguage, language } = useThemeStore();

  const [activeIndex, setActiveIndex] = useState(0);
  const [showLangPicker, setShowLangPicker] = useState(true);
  const flatRef = useRef<FlatList>(null);
  const scrollX = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x;
    const idx = Math.round(e.contentOffset.x / SW);
    setActiveIndex(idx);
  });

  const handleNext = () => {
    if (activeIndex < SLIDES.length - 1) {
      flatRef.current?.scrollToIndex({ index: activeIndex + 1 });
    } else {
      handleGetStarted();
    }
  };

  const handleGetStarted = () => {
    setOnboarded();
    router.replace('/(auth)/login');
  };

  const handleLangSelect = (code: LanguageCode) => {
    setLanguage(code);
    i18n.changeLanguage(code);
    setShowLangPicker(false);
  };

  if (showLangPicker) {
    return (
      <LinearGradient
        colors={gradients.heroGreen as [string, string, string]}
        style={{ flex: 1 }}
      >
        <SafeAreaView style={{ flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' }}>
          {/* Logo area */}
          <View
            style={{
              width: 96,
              height: 96,
              borderRadius: 28,
              backgroundColor: 'rgba(255,255,255,0.15)',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 24,
              borderWidth: 2,
              borderColor: 'rgba(255,255,255,0.3)',
            }}
          >
            <Ionicons name="leaf" size={48} color="#fff" />
          </View>

          <Text
            style={{
              fontSize: 28,
              fontFamily: 'Poppins_700Bold',
              color: '#fff',
              textAlign: 'center',
              marginBottom: 4,
            }}
          >
            {t('common.appName')}
          </Text>

          <Text
            style={{
              fontSize: 14,
              fontFamily: 'Poppins_400Regular',
              color: 'rgba(255,255,255,0.7)',
              marginBottom: 48,
            }}
          >
            Digital Gram Panchayat
          </Text>

          <Text
            style={{
              fontSize: 16,
              fontFamily: 'Poppins_600SemiBold',
              color: '#fff',
              marginBottom: 20,
            }}
          >
            {t('onboarding.language')}
          </Text>

          <View style={{ width: '100%', gap: 12 }}>
            {LANG_OPTIONS.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                onPress={() => handleLangSelect(lang.code)}
                style={{
                  backgroundColor: language === lang.code
                    ? 'rgba(255,255,255,0.25)'
                    : 'rgba(255,255,255,0.1)',
                  borderRadius: radius.xl,
                  padding: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderWidth: 1.5,
                  borderColor: language === lang.code
                    ? 'rgba(255,255,255,0.5)'
                    : 'rgba(255,255,255,0.2)',
                }}
              >
                <View>
                  <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
                    {lang.label}
                  </Text>
                  <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: 'Poppins_400Regular' }}>
                    {lang.native}
                  </Text>
                </View>
                {language === lang.code && (
                  <Ionicons name="checkmark-circle" size={24} color="#fff" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Animated.FlatList
        ref={flatRef as any}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const inputRange = [(index - 1) * SW, index * SW, (index + 1) * SW];
          return (
            <LinearGradient
              colors={item.gradient as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 0.3, y: 1 }}
              style={{ width: SW, height: SH, padding: 32 }}
            >
              <SafeAreaView style={{ flex: 1, justifyContent: 'space-between' }}>
                {/* Top - skip */}
                <TouchableOpacity
                  onPress={handleGetStarted}
                  style={{ alignSelf: 'flex-end' }}
                >
                  <Text style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontFamily: 'Poppins_500Medium',
                    fontSize: 14,
                  }}>
                    {t('onboarding.skip')} →
                  </Text>
                </TouchableOpacity>

                {/* Center - illustration */}
                <View style={{ alignItems: 'center', flex: 1, justifyContent: 'center' }}>
                  <View
                    style={{
                      width: 160,
                      height: 160,
                      borderRadius: 40,
                      backgroundColor: 'rgba(255,255,255,0.15)',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 32,
                      borderWidth: 2,
                      borderColor: 'rgba(255,255,255,0.2)',
                    }}
                  >
                    <Ionicons name={item.icon as any} size={80} color="#fff" />
                  </View>

                  <Text style={{
                    fontSize: 26,
                    fontFamily: 'Poppins_700Bold',
                    color: '#fff',
                    textAlign: 'center',
                    marginBottom: 12,
                    lineHeight: 34,
                  }}>
                    {t(item.titleKey)}
                  </Text>

                  <Text style={{
                    fontSize: 15,
                    fontFamily: 'Poppins_400Regular',
                    color: 'rgba(255,255,255,0.75)',
                    textAlign: 'center',
                    lineHeight: 24,
                  }}>
                    {t(item.descKey)}
                  </Text>
                </View>

                {/* Bottom - dots + button */}
                <View style={{ gap: 24 }}>
                  {/* Dots */}
                  <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8 }}>
                    {SLIDES.map((_, i) => (
                      <View
                        key={i}
                        style={{
                          width: i === activeIndex ? 24 : 8,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: i === activeIndex
                            ? '#fff'
                            : 'rgba(255,255,255,0.4)',
                        }}
                      />
                    ))}
                  </View>

                  <Button
                    label={activeIndex === SLIDES.length - 1
                      ? t('onboarding.getStarted')
                      : t('common.next')}
                    onPress={handleNext}
                    size="lg"
                    fullWidth
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      borderWidth: 1.5,
                      borderColor: 'rgba(255,255,255,0.4)',
                    } as any}
                  />
                </View>
              </SafeAreaView>
            </LinearGradient>
          );
        }}
      />
    </View>
  );
}
