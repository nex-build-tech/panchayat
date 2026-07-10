import React from 'react';
import { View, Text, Platform } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useNotificationStore } from '@store/notificationStore';

type TabRoute = 'index' | 'services' | 'complaints' | 'notices' | 'profile';

const TAB_ICONS: Record<TabRoute, string> = {
  index:      'home',
  services:   'grid',
  complaints: 'alert-circle',
  notices:    'notifications',
  profile:    'person-circle',
};

function TabBarIcon({
  route,
  focused,
  activeColor,
  inactiveColor,
  isDark,
  badge,
}: {
  route: TabRoute;
  focused: boolean;
  activeColor: string;
  inactiveColor: string;
  isDark: boolean;
  badge?: number;
}) {
  const iconName = TAB_ICONS[route];
  const color = focused ? activeColor : inactiveColor;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', paddingVertical: 5 }}>
      <Ionicons name={iconName as any} size={22} color={color} />

      {/* Badge */}
      {badge != null && badge > 0 && (
        <View style={{
          position: 'absolute',
          top: 0,
          right: focused ? 6 : 2,
          backgroundColor: '#ef4444',
          borderRadius: 10,
          minWidth: 16,
          height: 16,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 3,
        }}>
          <Text style={{ color: '#fff', fontSize: 9, fontFamily: 'Poppins_700Bold' }}>
            {badge > 99 ? '99+' : badge}
          </Text>
        </View>
      )}
    </View>
  );
}

export default function TabsLayout() {
  const { t } = useTranslation();
  const { colors, isDark } = useTheme();
  const { unreadCount } = useNotificationStore();
  const { bottom: bottomInset } = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDark ? '#141414' : '#ffffff',
          borderTopWidth: 1,
          borderTopColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.08)',
          // Add system bottom inset so tab bar clears Android gesture nav bar
          height: Platform.OS === 'ios' ? 85 : 58 + bottomInset,
          paddingBottom: Platform.OS === 'ios' ? 25 : bottomInset + 4,
          paddingTop: 6,
          elevation: 20,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.12,
          shadowRadius: 6,
        },
        tabBarActiveTintColor:   colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarLabelStyle: {
          fontSize: 10,
          fontFamily: 'Poppins_500Medium',
          marginTop: 1,
        },
        tabBarIcon: ({ focused }) => (
          <TabBarIcon
            route={route.name as TabRoute}
            focused={focused}
            activeColor={colors.tabActive}
            inactiveColor={colors.tabInactive}
            isDark={isDark}
            badge={route.name === 'notices' ? unreadCount : undefined}
          />
        ),
      })}
    >
      <Tabs.Screen name="index"      options={{ title: t('home.greeting') }} />
      <Tabs.Screen name="services"   options={{ title: t('services.title') }} />
      <Tabs.Screen name="complaints" options={{ title: t('complaints.title') }} />
      <Tabs.Screen name="notices"    options={{ title: t('notices.title') }} />
      <Tabs.Screen name="profile"    options={{ title: t('profile.title') }} />
    </Tabs>
  );
}
