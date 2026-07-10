import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useNotificationStore } from '@store/notificationStore';
import { Badge } from '@components/ui/Badge';
import { EmptyState } from '@components/ui/EmptyState';

const TYPE_ICON: Record<string, { icon: string; color: string }> = {
  complaint: { icon: 'alert-circle', color: '#ef4444' },
  payment:   { icon: 'card',         color: '#f59e0b' },
  notice:    { icon: 'document-text',color: '#3b82f6' },
  scheme:    { icon: 'star',         color: '#8b5cf6' },
  gramSabha: { icon: 'people',       color: '#0F4C35' },
  emergency: { icon: 'warning',      color: '#dc2626' },
  general:   { icon: 'notifications',color: '#64748b' },
};

export default function NotificationsScreen() {
  const { t } = useTranslation();
  const { colors, fonts, radius, shadow, isDark } = useTheme();
  const { notifications, markAsRead, markAllAsRead, deleteNotification, unreadCount } =
    useNotificationStore();

  // Mock notifications if empty
  const displayNotifs = notifications.length > 0 ? notifications : [
    {
      id: 'mock1',
      title: 'ग्रामसभा बैठक स्मरण',
      body: 'उद्या सायंकाळी ५ वाजता ग्रामपंचायत कार्यालयात बैठक आहे.',
      type: 'gramSabha' as const,
      isRead: false,
      createdAt: new Date().toISOString(),
    },
    {
      id: 'mock2',
      title: 'तक्रार अपडेट',
      body: 'तुमची तक्रार CMP-2026-0089 In Progress स्थितीत आहे.',
      type: 'complaint' as const,
      isRead: true,
      createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      id: 'mock3',
      title: 'देयक स्मरण',
      body: 'मालमत्ता कर ₹1,840 दिनांक ३१ मे पूर्वी भरा.',
      type: 'payment' as const,
      isRead: false,
      createdAt: new Date(Date.now() - 7200000).toISOString(),
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ flex: 1, fontSize: 20, fontFamily: 'Poppins_700Bold', color: colors.text }}>
          Notifications
          {unreadCount > 0 && (
            <Text style={{ color: colors.primary, fontSize: 16 }}> ({unreadCount})</Text>
          )}
        </Text>
        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllAsRead}>
            <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.primary }}>
              Mark all read
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {displayNotifs.length === 0 ? (
        <EmptyState
          icon="notifications-outline"
          title="No Notifications"
          description="You're all caught up!"
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 8 }} showsVerticalScrollIndicator={false}>
          {displayNotifs.map((notif, idx) => {
            const ti = TYPE_ICON[notif.type] ?? TYPE_ICON.general;
            const createdDate = new Date(notif.createdAt);
            const timeStr = createdDate.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

            return (
              <Animated.View key={notif.id} entering={FadeInDown.delay(idx * 50).springify()}>
                <TouchableOpacity
                  onPress={() => markAsRead(notif.id)}
                  activeOpacity={0.85}
                  style={{
                    backgroundColor: notif.isRead ? colors.card : `${ti.color}08`,
                    borderRadius: radius.xl,
                    padding: 14,
                    flexDirection: 'row',
                    gap: 12,
                    borderWidth: 1,
                    borderColor: notif.isRead ? colors.borderLight : `${ti.color}20`,
                    ...shadow.xs,
                  }}
                >
                  <View style={{
                    width: 42,
                    height: 42,
                    borderRadius: 13,
                    backgroundColor: `${ti.color}15`,
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                  }}>
                    <Ionicons name={ti.icon as any} size={20} color={ti.color} />
                    {!notif.isRead && (
                      <View style={{
                        position: 'absolute',
                        top: -2,
                        right: -2,
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: colors.primary,
                        borderWidth: 2,
                        borderColor: colors.background,
                      }} />
                    )}
                  </View>

                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontSize: 14,
                      fontFamily: notif.isRead ? fonts.regular : fonts.semiBold,
                      color: colors.text,
                      lineHeight: 20,
                    }}>
                      {notif.title}
                    </Text>
                    <Text style={{
                      fontSize: 12,
                      fontFamily: fonts.regular,
                      color: colors.textSecondary,
                      lineHeight: 18,
                      marginTop: 2,
                    }}
                      numberOfLines={2}
                    >
                      {notif.body}
                    </Text>
                    <Text style={{ fontSize: 10, color: colors.textTertiary, marginTop: 6, fontFamily: fonts.regular }}>
                      {timeStr}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => deleteNotification(notif.id)}
                    hitSlop={8}
                  >
                    <Ionicons name="close" size={16} color={colors.iconMuted} />
                  </TouchableOpacity>
                </TouchableOpacity>
              </Animated.View>
            );
          })}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
