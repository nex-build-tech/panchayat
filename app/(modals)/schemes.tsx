import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { Badge } from '@components/ui/Badge';
import { Card } from '@components/ui/Card';

const ALL_SCHEMES = [
  {
    id: 'pm-awas', name: 'PM आवास योजना', nameEn: 'PM Awas Yojana',
    benefit: '₹1.2 लाख अनुदान', category: 'housing', type: 'central',
    icon: 'home', color: '#f97316', isEligible: true,
    shortDesc: 'गरीब कुटुंबांना पक्के घर बांधण्यासाठी आर्थिक मदत.',
  },
  {
    id: 'pm-kisan', name: 'PM किसान सन्मान', nameEn: 'PM Kisan Samman',
    benefit: '₹6000/वर्ष', category: 'agriculture', type: 'central',
    icon: 'leaf', color: '#22c55e', isEligible: true,
    shortDesc: 'लहान शेतकऱ्यांना वार्षिक ₹6000 थेट बँक खात्यात.',
  },
  {
    id: 'mahashweta', name: 'महाश्वेता योजना', nameEn: 'Mahashweta Scheme',
    benefit: 'मोफत उपचार', category: 'health', type: 'state',
    icon: 'medical', color: '#06b6d4', isEligible: true,
    shortDesc: 'BPL कुटुंबांना ₹1.5 लाखांपर्यंत मोफत वैद्यकीय उपचार.',
  },
  {
    id: 'ujjwala', name: 'PM उज्ज्वला', nameEn: 'PM Ujjwala Yojana',
    benefit: 'मोफत LPG जोडणी', category: 'housing', type: 'central',
    icon: 'flame', color: '#f59e0b', isEligible: false,
    shortDesc: 'BPL महिलांना मोफत LPG गॅस जोडणी आणि सिलिंडर.',
  },
  {
    id: 'swachh', name: 'स्वच्छ भारत', nameEn: 'Swachh Bharat Mission',
    benefit: '₹12,000 शौचालय', category: 'housing', type: 'central',
    icon: 'home', color: '#8b5cf6', isEligible: true,
    shortDesc: 'घरात शौचालय बांधण्यासाठी ₹12,000 अनुदान.',
  },
  {
    id: 'mahajobs', name: 'मनरेगा', nameEn: 'MGNREGS',
    benefit: '100 दिवस काम', category: 'agriculture', type: 'central',
    icon: 'people', color: '#3b82f6', isEligible: true,
    shortDesc: 'प्रत्येक ग्रामीण कुटुंबाला वर्षात किमान 100 दिवस हमीभावाचे काम.',
  },
];

// Exactly 4 categories — WhatsApp-style compact filter
const CATEGORIES = [
  { id: 'all',         label: 'All'         },
  { id: 'housing',     label: 'Housing'     },
  { id: 'agriculture', label: 'Agriculture' },
  { id: 'health',      label: 'Health'      },
];

export default function SchemesScreen() {
  const { t } = useTranslation();
  const { colors, fonts, radius, shadow, isDark } = useTheme();
  const { bottom: bottomInset } = useSafeAreaInsets();
  const [search, setSearch]       = useState('');
  const [category, setCategory]   = useState('all');
  const [bookmarked, setBookmarked] = useState<string[]>([]);

  const filtered = ALL_SCHEMES.filter((s) => {
    const matchCat    = category === 'all' || s.category === category;
    const matchSearch = search === '' ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.nameEn.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleBookmark = (id: string) =>
    setBookmarked((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id],
    );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* ── Header ───────────────────────────────────────────── */}
      <LinearGradient
        colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#7c3aed', '#a78bfa']}
        style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: '#fff', flex: 1 }}>
            {t('schemes.title')}
          </Text>
        </View>

        {/* Search bar */}
        <View style={{
          flexDirection: 'row', alignItems: 'center',
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: radius.xl, paddingHorizontal: 14, height: 42,
          gap: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
        }}>
          <Ionicons name="search" size={16} color="rgba(255,255,255,0.7)" />
          <TextInput
            placeholder={t('schemes.search')}
            placeholderTextColor="rgba(255,255,255,0.5)"
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1, fontSize: 14, color: '#fff', fontFamily: fonts.regular }}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color="rgba(255,255,255,0.6)" />
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* ── Category filter — compact, WhatsApp-style ────────── */}
      <View style={{
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: colors.borderLight,
        backgroundColor: colors.background,
      }}>
        {CATEGORIES.map((cat) => {
          const active = category === cat.id;
          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setCategory(cat.id)}
              activeOpacity={0.8}
              style={{
                flex: 1,
                alignItems: 'center',
                paddingVertical: 7,
                borderRadius: radius.full,
                backgroundColor: active ? colors.primary : colors.surface,
                borderWidth: 1.5,
                borderColor: active ? colors.primary : colors.border,
              }}
            >
              <Text style={{
                fontSize: 12,
                fontFamily: active ? fonts.semiBold : fonts.medium,
                color: active ? '#fff' : colors.textSecondary,
              }}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ── Scheme cards ─────────────────────────────────────── */}
      <ScrollView
        contentContainerStyle={{
          padding: 16,
          gap: 12,
          paddingBottom: 24 + bottomInset,
        }}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={{ alignItems: 'center', paddingTop: 48, gap: 12 }}>
            <Ionicons name="search-outline" size={48} color={colors.textTertiary} />
            <Text style={{ fontSize: 15, fontFamily: fonts.medium, color: colors.textSecondary }}>
              No schemes found
            </Text>
          </View>
        ) : filtered.map((scheme) => (
          <Card key={scheme.id} variant="elevated">
            <View style={{ gap: 10 }}>
              {/* Top row: icon + title + bookmark */}
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                <View style={{
                  width: 50, height: 50, borderRadius: 16,
                  backgroundColor: `${scheme.color}18`,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Ionicons name={scheme.icon as any} size={24} color={scheme.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text, lineHeight: 20 }}>
                    {scheme.name}
                  </Text>
                  <Text style={{ fontSize: 12, color: colors.textTertiary, fontFamily: fonts.regular }}>
                    {scheme.nameEn}
                  </Text>
                </View>
                <TouchableOpacity onPress={() => toggleBookmark(scheme.id)} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                  <Ionicons
                    name={bookmarked.includes(scheme.id) ? 'bookmark' : 'bookmark-outline'}
                    size={20}
                    color={bookmarked.includes(scheme.id) ? colors.accent : colors.iconMuted}
                  />
                </TouchableOpacity>
              </View>

              {/* Description */}
              <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.textSecondary, lineHeight: 19 }}>
                {scheme.shortDesc}
              </Text>

              {/* Badges row */}
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <View style={{
                  backgroundColor: `${scheme.color}15`, borderRadius: 8,
                  paddingHorizontal: 10, paddingVertical: 4,
                }}>
                  <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: scheme.color }}>
                    {scheme.benefit}
                  </Text>
                </View>
                <Badge
                  label={scheme.type === 'central' ? t('schemes.central') : t('schemes.state')}
                  variant={scheme.type === 'central' ? 'info' : 'primary'}
                  size="sm"
                />
                <Badge
                  label={scheme.isEligible ? t('schemes.eligible') : t('schemes.notEligible')}
                  variant={scheme.isEligible ? 'success' : 'error'}
                  size="sm"
                  dot
                />
              </View>

              {/* Action buttons — with clear top margin so they don't crowd badges */}
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
                <TouchableOpacity
                  activeOpacity={0.85}
                  style={{
                    flex: 1, height: 40, borderRadius: radius.lg,
                    backgroundColor: colors.primaryMuted,
                    alignItems: 'center', justifyContent: 'center',
                    borderWidth: 1, borderColor: `${colors.primary}22`,
                  }}
                >
                  <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: colors.primary }}>
                    {t('schemes.checkEligibility')}
                  </Text>
                </TouchableOpacity>

                {scheme.isEligible && (
                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={{
                      flex: 1, height: 40, borderRadius: radius.lg,
                      backgroundColor: colors.primary,
                      alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: '#fff' }}>
                      {t('schemes.applyNow')}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
