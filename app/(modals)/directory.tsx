import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Linking,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { Card } from '@components/ui/Card';

const DIRECTORY = [
  {
    category: 'offices',
    icon: 'business',
    color: '#0F4C35',
    entries: [
      { id: 'd1', name: 'ग्रामपंचायत कार्यालय', address: 'मुख्य रस्ता, आंबोली', phone: '02363-255555', timing: '10am – 5pm', closed: 'Sun' },
      { id: 'd2', name: 'तलाठी कार्यालय', address: 'तहसील बिल्डिंग, सावंतवाडी', phone: '02363-255556', timing: '10am – 5pm', closed: 'Sun' },
    ],
  },
  {
    category: 'hospitals',
    icon: 'medical',
    color: '#06b6d4',
    entries: [
      { id: 'd3', name: 'प्राथमिक आरोग्य केंद्र', address: 'वार्ड १, आंबोली', phone: '02363-255557', timing: '24/7', closed: null },
      { id: 'd4', name: 'उपजिल्हा रुग्णालय', address: 'कुडाळ', phone: '02362-222333', timing: '8am – 8pm', closed: null },
    ],
  },
  {
    category: 'schools',
    icon: 'school',
    color: '#f97316',
    entries: [
      { id: 'd5', name: 'जि.प. प्राथमिक शाळा', address: 'वार्ड २, आंबोली', phone: '02363-255558', timing: '7am – 1pm', closed: 'Sat, Sun' },
      { id: 'd6', name: 'हायस्कूल आंबोली', address: 'मुख्य रस्ता', phone: '02363-255559', timing: '7:30am – 1:30pm', closed: 'Sat, Sun' },
    ],
  },
  {
    category: 'staff',
    icon: 'people',
    color: '#8b5cf6',
    entries: [
      { id: 'd7', name: 'ग्रामसेवक - रामचंद्र पाटील', address: 'ग्रामपंचायत कार्यालय', phone: '9876543210', timing: '10am – 5pm', closed: 'Sun' },
      { id: 'd8', name: 'सरपंच - सुनीता देसाई', address: 'आंबोली', phone: '9876543211', timing: 'By appointment', closed: null },
    ],
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  offices:   'Offices / कार्यालये',
  hospitals: 'Hospitals / रुग्णालये',
  schools:   'Schools / शाळा',
  staff:     'Staff / कर्मचारी',
};

export default function DirectoryScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<string | null>('offices');

  const filteredDir = DIRECTORY.map((cat) => ({
    ...cat,
    entries: cat.entries.filter(
      (e) =>
        search === '' ||
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.phone.includes(search)
    ),
  })).filter((cat) => cat.entries.length > 0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient
        colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#0F4C35', '#1a9f56']}
        style={{ padding: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
            {t('directory.title')}
          </Text>
        </View>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: radius.xl,
          paddingHorizontal: 14,
          height: 44,
          gap: 10,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.25)',
        }}>
          <Ionicons name="search" size={16} color="rgba(255,255,255,0.7)" />
          <TextInput
            placeholder="Search by name or phone..."
            placeholderTextColor="rgba(255,255,255,0.5)"
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1, fontSize: 14, color: '#fff', fontFamily: fonts.regular }}
          />
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ padding: 16, gap: 12 }}
        showsVerticalScrollIndicator={false}
      >
        {filteredDir.map((cat, cidx) => (
          <Animated.View key={cat.category} entering={FadeInDown.delay(cidx * 60).springify()}>
            {/* Category header */}
            <TouchableOpacity
              onPress={() => setExpanded(expanded === cat.category ? null : cat.category)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                backgroundColor: colors.card,
                borderRadius: radius.xl,
                padding: 14,
                marginBottom: expanded === cat.category ? 8 : 0,
                borderWidth: 1,
                borderColor: colors.border,
              }}
            >
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: `${cat.color}18`,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Ionicons name={cat.icon as any} size={20} color={cat.color} />
              </View>
              <Text style={{ flex: 1, fontSize: 15, fontFamily: fonts.semiBold, color: colors.text }}>
                {CATEGORY_LABELS[cat.category]}
              </Text>
              <View style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: colors.surface,
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Ionicons
                  name={expanded === cat.category ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color={colors.iconMuted}
                />
              </View>
            </TouchableOpacity>

            {/* Entries */}
            {expanded === cat.category && (
              <View style={{ gap: 8 }}>
                {cat.entries.map((entry, eidx) => (
                  <Animated.View key={entry.id} entering={FadeInDown.delay(eidx * 50).springify()}>
                    <Card variant="elevated">
                      <View style={{ gap: 10 }}>
                        <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text }}>
                          {entry.name}
                        </Text>

                        <View style={{ gap: 6 }}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Ionicons name="location-outline" size={13} color={colors.textTertiary} />
                            <Text style={{ fontSize: 12, color: colors.textSecondary, fontFamily: fonts.regular, flex: 1 }}>
                              {entry.address}
                            </Text>
                          </View>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                            <Ionicons name="time-outline" size={13} color={colors.textTertiary} />
                            <Text style={{ fontSize: 12, color: colors.textSecondary, fontFamily: fonts.regular }}>
                              {entry.timing}
                              {entry.closed ? ` • Closed: ${entry.closed}` : ''}
                            </Text>
                          </View>
                        </View>

                        <TouchableOpacity
                          onPress={() => Linking.openURL(`tel:${entry.phone}`)}
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            gap: 8,
                            backgroundColor: colors.primaryMuted,
                            borderRadius: radius.lg,
                            padding: 10,
                          }}
                        >
                          <Ionicons name="call" size={16} color={colors.primary} />
                          <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.primary }}>
                            {entry.phone}
                          </Text>
                          <View style={{ flex: 1 }} />
                          <Text style={{ fontSize: 11, color: colors.primary, fontFamily: fonts.regular }}>
                            {t('common.call')} →
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </Card>
                  </Animated.View>
                ))}
              </View>
            )}
          </Animated.View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
