import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@hooks/useTheme';
import { useAuthStore } from '@store/authStore';
import { useThemeStore } from '@store/themeStore';
import { Badge } from '@components/ui/Badge';
import { Card } from '@components/ui/Card';
import { LANGUAGES, type LanguageCode } from '@translations/index';
import i18n from '@translations/index';
import { COLOR_THEMES, type ColorThemeKey } from '@theme/colorThemes';

interface MenuItem {
  id: string;
  icon: string;
  labelKey: string;
  color: string;
  badge?: string;
  onPress: () => void;
  hasToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (v: boolean) => void;
  isDanger?: boolean;
}

export default function ProfileScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark, toggleTheme, colorTheme, setColorTheme } = useTheme();
  const { user, logout } = useAuthStore();
  const { theme, language, setLanguage } = useThemeStore();
  const [notifEnabled, setNotifEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      t('profile.logout'),
      t('profile.logoutConfirm'),
      [
        { text: t('common.cancel'),  style: 'cancel' },
        {
          text: t('profile.logout'),
          style: 'destructive',
          onPress: () => {
            logout();
            router.replace('/');
          },
        },
      ]
    );
  };

  const handleLanguageChange = (code: LanguageCode) => {
    setLanguage(code);
    i18n.changeLanguage(code);
  };

  const MENU_SECTIONS: { title: string; items: MenuItem[] }[] = [
    {
      title: 'Account',
      items: [
        {
          id: 'edit',
          icon: 'person-outline',
          labelKey: 'profile.editProfile',
          color: colors.primary,
          onPress: () => router.push('/(modals)/edit-profile' as any),
        },
        {
          id: 'docs',
          icon: 'document-text-outline',
          labelKey: 'profile.documents',
          color: '#8b5cf6',
          onPress: () => router.push('/(modals)/my-documents' as any),
        },
        {
          id: 'payments',
          icon: 'card-outline',
          labelKey: 'payments.history',
          color: '#f59e0b',
          onPress: () => router.push('/(modals)/payments' as any),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          id: 'dark',
          icon: isDark ? 'moon' : 'sunny-outline',
          labelKey: 'profile.darkMode',
          color: isDark ? '#8b5cf6' : '#f59e0b',
          hasToggle: true,
          toggleValue: isDark,
          onToggle: () => toggleTheme(),
          onPress: () => {},
        },
        {
          id: 'notif',
          icon: 'notifications-outline',
          labelKey: 'profile.notifications',
          color: '#3b82f6',
          hasToggle: true,
          toggleValue: notifEnabled,
          onToggle: setNotifEnabled,
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Info & Help',
      items: [
        {
          id: 'help',
          icon: 'help-circle-outline',
          labelKey: 'profile.helpSupport',
          color: '#06b6d4',
          onPress: () => {},
        },
        {
          id: 'privacy',
          icon: 'shield-checkmark-outline',
          labelKey: 'profile.privacy',
          color: '#22c55e',
          onPress: () => {},
        },
        {
          id: 'rate',
          icon: 'star-outline',
          labelKey: 'profile.rateApp',
          color: '#fbbf24',
          onPress: () => {},
        },
        {
          id: 'info',
          icon: 'information-circle-outline',
          labelKey: 'profile.appInfo',
          color: colors.textMuted,
          badge: 'v1.0.0',
          onPress: () => {},
        },
      ],
    },
  ];

  const roleVariant = user?.role === 'admin' ? 'error' : user?.role === 'staff' ? 'warning' : 'primary';
  const roleLabel = user?.role === 'admin' ? t('profile.admin') : user?.role === 'staff' ? t('profile.staff') : t('profile.citizen');

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Profile header — STICKY */}
      <LinearGradient
        colors={isDark
          ? (gradients.dashHeaderDark as [string, string])
          : (gradients.dashHeader as [string, string])}
        style={{
          paddingTop: Platform.OS === 'ios' ? 56 : 44,
          paddingBottom: 28,
          paddingHorizontal: 20,
          alignItems: 'center',
          borderBottomLeftRadius: 32,
          borderBottomRightRadius: 32,
        }}
      >
          {/* Avatar */}
          <TouchableOpacity
            activeOpacity={0.85}
            style={{
              width: 88,
              height: 88,
              borderRadius: 44,
              backgroundColor: 'rgba(255,255,255,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 3,
              borderColor: 'rgba(255,255,255,0.5)',
              marginBottom: 14,
            }}
          >
            <Text style={{ fontSize: 36, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
              {(user?.name ?? 'N')[0].toUpperCase()}
            </Text>
            <View style={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: colors.accent,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 2,
              borderColor: '#fff',
            }}>
              <Ionicons name="camera" size={14} color="#fff" />
            </View>
          </TouchableOpacity>

          <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: '#fff', marginBottom: 4 }}>
            {user?.name ?? 'नागरिक'}
          </Text>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Ionicons name="call" size={13} color="rgba(255,255,255,0.7)" />
            <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.75)' }}>
              +91 {user?.mobile && user.mobile.length === 10 ? `${user.mobile.slice(0,5)} ${user.mobile.slice(5)}` : '98765 43210'}
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Badge label={roleLabel} variant={roleVariant} />
            {user?.isVerified && (
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 4,
                backgroundColor: 'rgba(34,197,94,0.2)',
                borderRadius: 20,
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderWidth: 1,
                borderColor: 'rgba(34,197,94,0.4)',
              }}>
                <Ionicons name="checkmark-circle" size={12} color="#4ade80" />
                <Text style={{ fontSize: 10, fontFamily: fonts.semiBold, color: '#4ade80' }}>
                  {t('profile.verified')}
                </Text>
              </View>
            )}
          </View>

          {/* Village info */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            marginTop: 12,
            backgroundColor: 'rgba(255,255,255,0.1)',
            borderRadius: radius.lg,
            paddingHorizontal: 14,
            paddingVertical: 8,
          }}>
            <Ionicons name="location" size={14} color="rgba(255,255,255,0.8)" />
            <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.85)' }}>
              {user?.village}, {user?.taluka}, {user?.district}
            </Text>
          </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Platform.OS === 'ios' ? 100 : 80 }}
      >
        <View style={{ padding: 20, gap: 20 }}>
          {/* Language selector */}
          <Animated.View entering={FadeInDown.delay(50).springify()}>
            <Card variant="elevated">
              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.textSecondary, marginBottom: 12 }}>
                {t('profile.language')}
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {(Object.entries(LANGUAGES) as [LanguageCode, { label: string; nativeLabel: string }][]).map(([code, info]) => (
                  <TouchableOpacity
                    key={code}
                    onPress={() => handleLanguageChange(code)}
                    style={{
                      flex: 1,
                      paddingVertical: 10,
                      borderRadius: radius.lg,
                      backgroundColor: language === code ? colors.primary : colors.surface,
                      borderWidth: 1.5,
                      borderColor: language === code ? colors.primary : colors.border,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{
                      fontSize: 13,
                      fontFamily: fonts.semiBold,
                      color: language === code ? '#fff' : colors.textSecondary,
                    }}>
                      {info.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Card>
          </Animated.View>

          {/* Color Theme Picker */}
          <Animated.View entering={FadeInDown.delay(100).springify()}>
            <Card variant="elevated">
              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.textSecondary, marginBottom: 14 }}>
                🎨  App Color Theme
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {(Object.entries(COLOR_THEMES) as [ColorThemeKey, typeof COLOR_THEMES[ColorThemeKey]][]).map(([key, def]) => {
                  const accent = def[isDark ? 'dark' : 'light'];
                  const isActive = colorTheme === key;
                  return (
                    <TouchableOpacity
                      key={key}
                      onPress={() => setColorTheme(key)}
                      style={{
                        width: '30%',
                        alignItems: 'center',
                        gap: 6,
                        paddingVertical: 10,
                        borderRadius: 14,
                        borderWidth: isActive ? 2 : 1,
                        borderColor: isActive ? accent.primary : colors.border,
                        backgroundColor: isActive ? `${accent.primary}15` : colors.card,
                      }}
                    >
                      {/* Colour swatch */}
                      <View style={{ flexDirection: 'row', gap: 2 }}>
                        <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: accent.primary }} />
                        <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: accent.accent }} />
                      </View>
                      <Text style={{ fontSize: 9, fontFamily: fonts.medium, color: isActive ? accent.primary : colors.textSecondary, textAlign: 'center' }}>
                        {def.emoji} {def.label}
                      </Text>
                      {isActive && (
                        <View style={{
                          position: 'absolute', top: 4, right: 4,
                          width: 14, height: 14, borderRadius: 7,
                          backgroundColor: accent.primary,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Ionicons name="checkmark" size={9} color="#fff" />
                        </View>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </Card>
          </Animated.View>

          {/* Menu sections */}
          {MENU_SECTIONS.map((section, sIdx) => (
            <Animated.View
              key={section.title}
              entering={FadeInDown.delay(100 + sIdx * 80).springify()}
            >
              <Text style={{
                fontSize: 12,
                fontFamily: fonts.semiBold,
                color: colors.textTertiary,
                textTransform: 'uppercase',
                letterSpacing: 1,
                marginBottom: 10,
              }}>
                {section.title}
              </Text>

              <Card variant="elevated" padding={0}>
                {section.items.map((item, iIdx) => (
                  <TouchableOpacity
                    key={item.id}
                    onPress={item.onPress}
                    activeOpacity={0.75}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      padding: 16,
                      borderBottomWidth: iIdx < section.items.length - 1 ? 1 : 0,
                      borderBottomColor: colors.divider,
                      gap: 14,
                    }}
                  >
                    <View style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      backgroundColor: `${item.color}18`,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Ionicons name={item.icon as any} size={20} color={item.color} />
                    </View>

                    <Text style={{
                      flex: 1,
                      fontSize: 14,
                      fontFamily: fonts.medium,
                      color: item.isDanger ? colors.error : colors.text,
                    }}>
                      {t(item.labelKey as any)}
                    </Text>

                    {item.badge && (
                      <Badge label={item.badge} variant="secondary" size="sm" />
                    )}

                    {item.hasToggle ? (
                      <Switch
                        value={item.toggleValue}
                        onValueChange={item.onToggle}
                        trackColor={{ false: colors.border, true: colors.primary }}
                        thumbColor="#fff"
                      />
                    ) : (
                      <Ionicons name="chevron-forward" size={16} color={colors.iconMuted} />
                    )}
                  </TouchableOpacity>
                ))}
              </Card>
            </Animated.View>
          ))}

          {/* Logout */}
          <Animated.View entering={FadeInDown.delay(450).springify()}>
            <TouchableOpacity
              onPress={handleLogout}
              activeOpacity={0.85}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                backgroundColor: colors.errorBg,
                borderRadius: radius.xl,
                padding: 16,
                borderWidth: 1,
                borderColor: `${colors.error}30`,
              }}
            >
              <Ionicons name="log-out-outline" size={20} color={colors.error} />
              <Text style={{
                fontSize: 15,
                fontFamily: fonts.semiBold,
                color: colors.error,
              }}>
                {t('profile.logout')}
              </Text>
            </TouchableOpacity>
          </Animated.View>

          {/* App version */}
          <Text style={{
            textAlign: 'center',
            fontSize: 11,
            fontFamily: fonts.regular,
            color: colors.textTertiary,
          }}>
            Smart Gram Panchayat v1.0.0
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
