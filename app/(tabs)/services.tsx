import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  FadeIn,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { Badge } from '@components/ui/Badge';
import { Card } from '@components/ui/Card';

interface ServiceItem {
  id: string;
  titleKey: string;
  icon: string;
  color: string;
  category: 'certificate' | 'tax' | 'track';
  time: string;
  isOnline: boolean;
}

const SERVICES: ServiceItem[] = [
  { id: 'birth',    titleKey: 'services.birthCert',      icon: 'person-add',  color: '#3b82f6', category: 'certificate', time: '7 days',  isOnline: true },
  { id: 'death',    titleKey: 'services.deathCert',      icon: 'flower',      color: '#6b7280', category: 'certificate', time: '7 days',  isOnline: true },
  { id: 'marriage', titleKey: 'services.marriageCert',   icon: 'heart',       color: '#ec4899', category: 'certificate', time: '10 days', isOnline: true },
  { id: 'income',   titleKey: 'services.incomeCert',     icon: 'cash',        color: '#22c55e', category: 'certificate', time: '3 days',  isOnline: true },
  { id: 'domicile', titleKey: 'services.domicileCert',   icon: 'location',    color: '#f97316', category: 'certificate', time: '5 days',  isOnline: true },
  { id: 'property', titleKey: 'services.propertyTax',    icon: 'home',        color: '#f59e0b', category: 'tax',         time: 'Instant', isOnline: true },
  { id: 'water',    titleKey: 'services.waterTax',       icon: 'water',       color: '#06b6d4', category: 'tax',         time: 'Instant', isOnline: true },
  { id: 'receipt',  titleKey: 'services.downloadReceipt',icon: 'download',    color: '#8b5cf6', category: 'track',       time: 'Instant', isOnline: true },
  { id: 'track',    titleKey: 'services.trackApplication',icon: 'search',     color: '#0F4C35', category: 'track',       time: '-',       isOnline: true },
];

const CATEGORIES = [
  { id: 'all',         label: 'All' },
  { id: 'certificate', label: 'Certificates' },
  { id: 'tax',         label: 'Tax' },
  { id: 'track',       label: 'Track' },
];

const MY_APPLICATIONS = [
  {
    id: 'app1', service: 'Birth Certificate', serviceId: 'birth',
    number: 'GP-2026-0042', status: 'approved', date: '12 May 2026',
    approvedDate: '16 May 2026', icon: 'person-add', color: '#3b82f6',
  },
  {
    id: 'app2', service: 'Income Certificate', serviceId: 'income',
    number: 'GP-2026-0038', status: 'processing', date: '8 May 2026',
    approvedDate: null, icon: 'cash', color: '#22c55e',
  },
  {
    id: 'app3', service: 'Domicile Certificate', serviceId: 'domicile',
    number: 'GP-2026-0031', status: 'pending', date: '2 May 2026',
    approvedDate: null, icon: 'location', color: '#f97316',
  },
];

// ─── Skeleton card ────────────────────────────────────────────────────────────
function SkeletonCard({
  shimmerStyle,
  colors,
  isDark,
  radius,
}: {
  shimmerStyle: any;
  colors: any;
  isDark: boolean;
  radius: any;
}) {
  const base = isDark ? '#243045' : '#e5e7eb';
  const light = isDark ? '#2d3d55' : '#f0f0f0';
  return (
    <Animated.View style={[shimmerStyle, {
      width: '47%',
      backgroundColor: isDark ? '#1a2332' : '#f3f4f6',
      borderRadius: radius.xl,
      padding: 16,
      gap: 10,
      borderWidth: 1,
      borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
    }]}>
      <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: base }} />
      <View style={{ width: '72%', height: 12, borderRadius: 6, backgroundColor: base }} />
      <View style={{ width: '45%', height: 10, borderRadius: 5, backgroundColor: light }} />
    </Animated.View>
  );
}

// ─── Service card ─────────────────────────────────────────────────────────────
function ServiceCard({ service, onPress, colors, fonts, radius, shadow }: any) {
  return (
    <Animated.View entering={FadeIn.duration(220)} style={{ width: '47%' }}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={{
          backgroundColor: colors.card,
          borderRadius: radius.xl,
          padding: 16,
          gap: 12,
          ...shadow.sm,
          borderWidth: 1,
          borderColor: colors.borderLight,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={{
            width: 48, height: 48,
            borderRadius: 14,
            backgroundColor: `${service.color}18`,
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Ionicons name={service.icon as any} size={24} color={service.color} />
          </View>
          {service.isOnline && (
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success }} />
          )}
        </View>

        <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.text, lineHeight: 18 }}>
          {service.title}
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="time-outline" size={11} color={colors.textTertiary} />
          <Text style={{ fontSize: 10, color: colors.textTertiary, fontFamily: fonts.regular }}>
            {service.time}
          </Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── Main screen ──────────────────────────────────────────────────────────────
export default function ServicesScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const { bottom: bottomInset } = useSafeAreaInsets();

  const [search, setSearch]       = useState('');
  const [category, setCategory]   = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Shimmer animation — shared across all skeleton cards
  const shimmerOp = useSharedValue(0.45);
  useEffect(() => {
    if (isLoading) {
      shimmerOp.value = withRepeat(
        withSequence(
          withTiming(1,    { duration: 480 }),
          withTiming(0.45, { duration: 480 }),
        ),
        -1,
      );
    }
  }, [isLoading]);

  const shimmerStyle = useAnimatedStyle(() => ({ opacity: shimmerOp.value }));

  // Brief loading state when switching category
  const handleCategoryChange = useCallback((cat: string) => {
    if (cat === category) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsLoading(true);
    setCategory(cat);
    timerRef.current = setTimeout(() => setIsLoading(false), 320);
  }, [category]);

  // Also show skeleton briefly when search changes
  const handleSearch = useCallback((text: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSearch(text);
    setIsLoading(true);
    timerRef.current = setTimeout(() => setIsLoading(false), 250);
  }, []);

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const filtered = SERVICES.filter((s) => {
    const matchCat    = category === 'all' || s.category === category;
    const matchSearch = search === '' || t(s.titleKey).toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const statusBadge = (status: string) => {
    const map: Record<string, { label: string; variant: any }> = {
      pending:    { label: t('services.pending'),    variant: 'warning' },
      processing: { label: t('services.processing'), variant: 'info'    },
      approved:   { label: t('services.approved'),   variant: 'success' },
      rejected:   { label: t('services.rejected'),   variant: 'error'   },
    };
    return map[status] ?? { label: status, variant: 'secondary' };
  };

  // Skeleton count mirrors expected filtered count (max 4)
  const skeletonCount = Math.min(filtered.length || 4, 6);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        {/* Header */}
        <LinearGradient
          colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#0F4C35', '#1a9f56']}
          style={{
            paddingTop: Platform.OS === 'ios' ? 56 : 44,
            paddingBottom: 24,
            paddingHorizontal: 20,
            borderBottomLeftRadius: 28,
            borderBottomRightRadius: 28,
          }}
        >
          <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: '#fff', marginBottom: 4 }}>
            {t('services.title')}
          </Text>
          <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.7)' }}>
            {t('services.subtitle')}
          </Text>

          {/* Search */}
          <View style={{
            flexDirection: 'row', alignItems: 'center',
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: radius.xl, paddingHorizontal: 14,
            height: 46, marginTop: 16,
            borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
            gap: 10,
          }}>
            <Ionicons name="search" size={18} color="rgba(255,255,255,0.7)" />
            <TextInput
              placeholder={t('common.search') + '...'}
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={search}
              onChangeText={handleSearch}
              returnKeyType="search"
              style={{ flex: 1, fontSize: 14, fontFamily: fonts.regular, color: '#fff' }}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => handleSearch('')}>
                <Ionicons name="close-circle" size={18} color="rgba(255,255,255,0.6)" />
              </TouchableOpacity>
            )}
          </View>
        </LinearGradient>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: 20,
            paddingBottom: (Platform.OS === 'ios' ? 100 : 80) + bottomInset,
            gap: 20,
          }}
        >
          {/* Category filter pills */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => handleCategoryChange(cat.id)}
                  activeOpacity={0.8}
                  style={{
                    paddingHorizontal: 18, paddingVertical: 9,
                    borderRadius: radius.full,
                    backgroundColor: active ? colors.primary : colors.surface,
                    borderWidth: 1.5,
                    borderColor: active ? colors.primary : colors.border,
                  }}
                >
                  <Text style={{
                    fontSize: 13, fontFamily: fonts.medium,
                    color: active ? '#fff' : colors.textSecondary,
                  }}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Service grid — skeleton or real cards */}
          <View style={{ flexWrap: 'wrap', flexDirection: 'row', gap: 12 }}>
            {isLoading
              ? Array.from({ length: skeletonCount }).map((_, i) => (
                  <SkeletonCard
                    key={`sk${i}`}
                    shimmerStyle={shimmerStyle}
                    colors={colors}
                    isDark={isDark}
                    radius={radius}
                  />
                ))
              : filtered.map((service) => (
                  <ServiceCard
                    key={service.id}
                    service={{ ...service, title: t(service.titleKey) }}
                    onPress={() => router.push(`/(modals)/service/${service.id}` as any)}
                    colors={colors}
                    fonts={fonts}
                    radius={radius}
                    shadow={shadow}
                  />
                ))
            }
          </View>

          {/* My Applications */}
          <View>
            <Text style={{ fontSize: 17, fontFamily: fonts.semiBold, color: colors.text, marginBottom: 12 }}>
              माझे अर्ज / My Applications
            </Text>
            <View style={{ gap: 10 }}>
              {MY_APPLICATIONS.map((app) => (
                <Card
                  key={app.id}
                  variant="elevated"
                  onPress={() => router.push(`/(modals)/document/${app.id}` as any)}
                >
                  <View style={{ gap: 10 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <View style={{
                        width: 42, height: 42, borderRadius: 12,
                        backgroundColor: `${app.color}18`,
                        alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Ionicons name={app.icon as any} size={20} color={app.color} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text }}>
                          {app.service}
                        </Text>
                        <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: colors.textTertiary }}>
                          {app.number}
                        </Text>
                        <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular, marginTop: 2 }}>
                          Applied: {app.date}
                        </Text>
                      </View>
                      <Badge
                        label={statusBadge(app.status).label}
                        variant={statusBadge(app.status).variant}
                        dot
                      />
                    </View>
                    {app.status === 'approved' && (
                      <TouchableOpacity
                        onPress={() => router.push(`/(modals)/document/${app.id}` as any)}
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 8,
                          backgroundColor: '#dcfce7',
                          borderRadius: radius.lg,
                          paddingVertical: 10,
                          borderWidth: 1,
                          borderColor: '#86efac',
                        }}
                      >
                        <Ionicons name="download" size={16} color="#15803d" />
                        <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: '#15803d' }}>
                          दस्तऐवज पहा / View Document
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </Card>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
