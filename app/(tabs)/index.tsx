import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInUp,
  SlideInRight,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useAuthStore } from '@store/authStore';
import { useNotificationStore } from '@store/notificationStore';
import { Card } from '@components/ui/Card';
import { Badge } from '@components/ui/Badge';
import { VillageScene } from '@components/shared/VillageScene';
import {
  MOCK_STATS,
  MOCK_QUICK_ACTIONS,
  MOCK_ANNOUNCEMENTS,
  MOCK_SCHEMES,
  MOCK_WEATHER,
  MOCK_PENDING_PAYMENTS,
} from '@constants/mock';
import { getVillageEnglish } from '@constants/villages';

const { width: SW } = Dimensions.get('window');

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'greetingMorning';
  if (h < 17) return 'greetingAfternoon';
  if (h < 20) return 'greetingEvening';
  return 'greetingNight';
}

// ─── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon,
  color,
  delay = 0,
}: {
  label: string;
  value: number | string;
  icon: string;
  color: string;
  delay?: number;
}) {
  const { colors, radius, shadow } = useTheme();
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).springify()}
      style={{
        flex: 1,
        backgroundColor: colors.card,
        borderRadius: radius.xl,
        padding: 14,
        ...shadow.sm,
        minWidth: (SW - 48 - 10) / 2,
      }}
    >
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 10,
          backgroundColor: `${color}18`,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 10,
        }}
      >
        <Ionicons name={icon as any} size={18} color={color} />
      </View>
      <Text style={{
        fontSize: 22,
        fontFamily: 'Poppins_700Bold',
        color: colors.text,
        lineHeight: 28,
      }}>
        {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
      </Text>
      <Text style={{
        fontSize: 11,
        fontFamily: 'Poppins_400Regular',
        color: colors.textSecondary,
        marginTop: 2,
      }}>
        {label}
      </Text>
    </Animated.View>
  );
}

// ─── Quick Action ─────────────────────────────────────────────────────────────
function QuickActionBtn({
  icon,
  label,
  color,
  onPress,
  delay = 0,
}: {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
  delay?: number;
}) {
  const { colors, radius } = useTheme();
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).springify()}
      style={{ alignItems: 'center', width: (SW - 70) / 4 }}
    >
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
        style={{
          width: 58,
          height: 58,
          borderRadius: 18,
          backgroundColor: `${color}18`,
          borderWidth: 1,
          borderColor: `${color}28`,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 6,
        }}
      >
        <Ionicons name={icon as any} size={24} color={color} />
      </TouchableOpacity>
      <Text style={{
        fontSize: 10,
        fontFamily: 'Poppins_500Medium',
        color: colors.textSecondary,
        textAlign: 'center',
        lineHeight: 14,
      }}
        numberOfLines={2}
      >
        {label}
      </Text>
    </Animated.View>
  );
}

// ─── Main Screen ─────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const { t, i18n } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const { user } = useAuthStore();
  const { unreadCount } = useNotificationStore();
  const [refreshing, setRefreshing] = useState(false);
  const { bottom: bottomInset } = useSafeAreaInsets();

  const lang = i18n.language as 'mr' | 'hi' | 'en';

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setRefreshing(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* ── Dashboard Header — STICKY ───────────────────── */}
      <View style={{ borderBottomLeftRadius: 32, borderBottomRightRadius: 32, overflow: 'hidden' }}>
        {/* Village scene background illustration */}
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
          <VillageScene width={SW} height={280} isDark={isDark} village={user?.village ? getVillageEnglish(user.village) : undefined} />
        </View>
        {/* Gradient colour overlay for text readability */}
        <LinearGradient
          colors={isDark
            ? ['rgba(10,15,26,0.94)', 'rgba(13,21,32,0.91)']
            : ['rgba(4,32,16,0.78)', 'rgba(10,58,28,0.72)']}
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
          }}
        />
        <View
          style={{
            paddingTop: Platform.OS === 'ios' ? 56 : 44,
            paddingBottom: 28,
            paddingHorizontal: 20,
          }}
        >
          {/* Top row */}
          <Animated.View
            entering={FadeInDown.delay(0).springify()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 20,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 13,
                fontFamily: fonts.regular,
                color: 'rgba(255,255,255,0.7)',
              }}>
                {t(`home.${getGreeting()}`)} 👋
              </Text>
              <Text style={{
                fontSize: 20,
                fontFamily: 'Poppins_700Bold',
                color: '#fff',
                marginTop: 2,
              }}
                numberOfLines={1}
              >
                {user?.name ?? 'नागरिक'}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 }}>
                <Ionicons name="location-sharp" size={12} color="rgba(255,255,255,0.6)" />
                <Text style={{
                  fontSize: 12,
                  fontFamily: fonts.regular,
                  color: 'rgba(255,255,255,0.65)',
                }}>
                  {user?.village ?? 'आंबोली'}, {user?.taluka}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 10 }}>
              {/* Notification Bell */}
              <TouchableOpacity
                onPress={() => router.push('/(modals)/notifications')}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: 'rgba(255,255,255,0.15)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="notifications" size={20} color="#fff" />
                {unreadCount > 0 && (
                  <View style={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: '#ef4444',
                    borderWidth: 2,
                    borderColor: colors.primary,
                  }} />
                )}
              </TouchableOpacity>

              {/* Avatar */}
              <TouchableOpacity
                onPress={() => router.push('/(tabs)/profile')}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: 'rgba(255,255,255,0.4)',
                }}
              >
                <Text style={{ fontSize: 18, fontFamily: fonts.bold }}>
                  {(user?.name ?? 'N')[0].toUpperCase()}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          {/* Stats row */}
          <Animated.View
            entering={FadeInDown.delay(100).springify()}
            style={{
              flexDirection: 'row',
              gap: 10,
            }}
          >
            {[
              { value: MOCK_STATS.totalVillagers,  label: t('home.totalVillagers'),  icon: 'people',   color: '#60a5fa' },
              { value: MOCK_STATS.activeComplaints, label: t('home.activeComplaints'),icon: 'alert-circle',color: '#fbbf24' },
              { value: MOCK_STATS.pendingRequests,  label: t('home.pendingRequests'), icon: 'time',     color: '#f472b6' },
            ].map((stat) => (
              <View
                key={stat.label}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(255,255,255,0.12)',
                  borderRadius: 14,
                  padding: 12,
                  alignItems: 'center',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.15)',
                }}
              >
                <Ionicons name={stat.icon as any} size={16} color={stat.color} style={{ marginBottom: 4 }} />
                <Text style={{
                  fontSize: 18,
                  fontFamily: 'Poppins_700Bold',
                  color: '#fff',
                  lineHeight: 22,
                }}>
                  {stat.value}
                </Text>
                <Text style={{
                  fontSize: 9,
                  fontFamily: fonts.regular,
                  color: 'rgba(255,255,255,0.65)',
                  textAlign: 'center',
                  marginTop: 2,
                }}>
                  {stat.label}
                </Text>
              </View>
            ))}
          </Animated.View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        contentContainerStyle={{
          paddingBottom: (Platform.OS === 'ios' ? 100 : 80) + bottomInset,
        }}
      >
        <View style={{ paddingHorizontal: 20, paddingTop: 24, gap: 24 }}>

          {/* ── Pending Payments Banner ─────────────────── */}
          {MOCK_PENDING_PAYMENTS.length > 0 && (
            <Animated.View entering={FadeInDown.delay(150).springify()}>
              <TouchableOpacity
                onPress={() => router.push('/(modals)/payments')}
                activeOpacity={0.88}
              >
                <LinearGradient
                  colors={['#d97706', '#f59e0b']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    borderRadius: radius.xl,
                    padding: 16,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 22,
                      backgroundColor: 'rgba(255,255,255,0.2)',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons name="card" size={22} color="#fff" />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: '#fff' }}>
                      {t('home.pendingPayments')}
                    </Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
                      ₹{MOCK_PENDING_PAYMENTS.reduce((s, p) => s + p.amount, 0).toLocaleString('en-IN')}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.8)" />
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          )}

          {/* ── Quick Actions ──────────────────────────── */}
          <View>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
            }}>
              <Text style={{
                fontSize: 17,
                fontFamily: fonts.semiBold,
                color: colors.text,
              }}>
                {t('home.quickServices')}
              </Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/services')}>
                <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.primary }}>
                  {t('common.viewAll')} →
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 10,
            }}>
              {MOCK_QUICK_ACTIONS.map((action, idx) => (
                <QuickActionBtn
                  key={action.id}
                  icon={action.icon}
                  label={t(action.labelKey)}
                  color={action.color}
                  onPress={() => router.push(action.route as any)}
                  delay={idx * 40}
                />
              ))}
            </View>
          </View>

          {/* ── Weather & Village Info ─────────────────── */}
          <Animated.View entering={FadeInDown.delay(300).springify()}>
            <LinearGradient
              colors={isDark
                ? ['#0e1e2c', '#131f2e']
                : ['#e8f5ee', '#ffffff']}
              style={{
                borderRadius: radius['2xl'],
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 16,
                borderWidth: 1,
                borderColor: isDark ? colors.border : '#c6e8d2',
              }}
            >
              <View style={{
                width: 56,
                height: 56,
                borderRadius: 28,
                backgroundColor: isDark ? colors.primaryMuted : '#c6e8d2',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Text style={{ fontSize: 28 }}>⛅</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: colors.text }}>
                  {MOCK_WEATHER.temp}°C
                </Text>
                <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.textSecondary }}>
                  {lang === 'mr' ? MOCK_WEATHER.conditionMr : MOCK_WEATHER.condition}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.primary }}>
                  {MOCK_WEATHER.village}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 }}>
                  <Ionicons name="water" size={12} color={colors.info} />
                  <Text style={{ fontSize: 12, color: colors.textTertiary, fontFamily: fonts.regular }}>
                    {MOCK_WEATHER.humidity}%
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* ── Announcements ─────────────────────────── */}
          <View>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}>
              <Text style={{ fontSize: 17, fontFamily: fonts.semiBold, color: colors.text }}>
                {t('home.announcements')}
              </Text>
              <TouchableOpacity onPress={() => router.push('/(tabs)/notices')}>
                <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.primary }}>
                  {t('common.viewAll')} →
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{ gap: 12 }}>
              {MOCK_ANNOUNCEMENTS.map((ann, idx) => (
                <Animated.View
                  key={ann.id}
                  entering={FadeInDown.delay(200 + idx * 80).springify()}
                >
                  <Card
                    variant="elevated"
                    onPress={() => router.push(`/(modals)/notice/${ann.id}` as any)}
                  >
                    <View style={{ flexDirection: 'row', gap: 12 }}>
                      <View style={{
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        backgroundColor: `${ann.color}18`,
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        <Ionicons name={ann.icon as any} size={20} color={ann.color} />
                      </View>
                      <View style={{ flex: 1, gap: 4 }}>
                        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                          {ann.isPinned && (
                            <Badge label={t('notices.pinned')} variant="saffron" size="sm" />
                          )}
                          <Badge
                            label={ann.type === 'gramSabha'
                              ? t('notices.gramSabha')
                              : ann.type === 'payment'
                              ? t('payments.title')
                              : t('notices.title')}
                            variant={ann.type === 'payment' ? 'warning' : 'primary'}
                            size="sm"
                          />
                        </View>
                        <Text style={{
                          fontSize: 14,
                          fontFamily: fonts.semiBold,
                          color: colors.text,
                          lineHeight: 20,
                        }}>
                          {lang === 'mr' ? ann.title : lang === 'hi' ? ann.titleHi : ann.titleEn}
                        </Text>
                        <Text style={{
                          fontSize: 12,
                          fontFamily: fonts.regular,
                          color: colors.textSecondary,
                          lineHeight: 18,
                        }}
                          numberOfLines={2}
                        >
                          {ann.body}
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                          <Ionicons name="calendar-outline" size={12} color={colors.textTertiary} />
                          <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                            {ann.date}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </Card>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* ── Government Schemes ────────────────────── */}
          <View>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}>
              <Text style={{ fontSize: 17, fontFamily: fonts.semiBold, color: colors.text }}>
                {t('home.govSchemes')}
              </Text>
              <TouchableOpacity onPress={() => router.push('/(modals)/schemes' as any)}>
                <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.primary }}>
                  {t('common.viewAll')} →
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 12, paddingRight: 4 }}
            >
              {MOCK_SCHEMES.map((scheme, idx) => (
                <Animated.View
                  key={scheme.id}
                  entering={SlideInRight.delay(idx * 80).springify()}
                >
                  <TouchableOpacity
                    onPress={() => router.push(`/(modals)/scheme/${scheme.id}` as any)}
                    activeOpacity={0.88}
                    style={{
                      width: 160,
                      backgroundColor: colors.card,
                      borderRadius: radius.xl,
                      padding: 14,
                      gap: 10,
                      ...shadow.sm,
                      borderWidth: 1,
                      borderColor: colors.borderLight,
                    }}
                  >
                    <View style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      backgroundColor: `${scheme.color}18`,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Ionicons name={scheme.icon as any} size={22} color={scheme.color} />
                    </View>
                    <Text style={{
                      fontSize: 13,
                      fontFamily: fonts.semiBold,
                      color: colors.text,
                      lineHeight: 18,
                    }}>
                      {lang === 'mr' ? scheme.name : lang === 'hi' ? scheme.nameHi : scheme.nameEn}
                    </Text>
                    <View style={{
                      backgroundColor: `${scheme.color}15`,
                      borderRadius: 8,
                      paddingHorizontal: 8,
                      paddingVertical: 4,
                      alignSelf: 'flex-start',
                    }}>
                      <Text style={{ fontSize: 11, color: scheme.color, fontFamily: fonts.semiBold }}>
                        {scheme.benefit}
                      </Text>
                    </View>
                    <Badge
                      label={scheme.type === 'central' ? t('schemes.central') : t('schemes.state')}
                      variant={scheme.type === 'central' ? 'info' : 'primary'}
                      size="sm"
                    />
                  </TouchableOpacity>
                </Animated.View>
              ))}

              {/* View All card */}
              <TouchableOpacity
                onPress={() => router.push('/(modals)/schemes' as any)}
                activeOpacity={0.88}
                style={{
                  width: 120,
                  backgroundColor: colors.primaryMuted,
                  borderRadius: radius.xl,
                  padding: 14,
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  borderWidth: 1,
                  borderColor: `${colors.primary}30`,
                }}
              >
                <View style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: colors.primary,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Ionicons name="arrow-forward" size={20} color="#fff" />
                </View>
                <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: colors.primary, textAlign: 'center' }}>
                  {t('common.viewAll')}
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>

          {/* ── Emergency Quick Access ─────────────────── */}
          <Animated.View entering={FadeInDown.delay(400).springify()}>
            <TouchableOpacity
              onPress={() => router.push('/(modals)/emergency' as any)}
              activeOpacity={0.88}
            >
              <LinearGradient
                colors={['#7f1d1d', '#dc2626']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  borderRadius: radius.xl,
                  padding: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <View style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Ionicons name="call" size={24} color="#fff" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontFamily: fonts.bold, color: '#fff' }}>
                    {t('emergency.title')} 🚨
                  </Text>
                  <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', fontFamily: fonts.regular }}>
                    {t('emergency.subtitle')}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.8)" />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

        </View>
      </ScrollView>
    </View>
  );
}
