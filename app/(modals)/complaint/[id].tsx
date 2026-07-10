import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';

const MOCK_COMPLAINTS = [
  {
    id: 'c001',
    number: 'CMP-2026-0089',
    category: 'water_leakage',
    categoryIcon: 'water',
    categoryColor: '#3b82f6',
    categoryLabel: 'पाणी गळती',
    description: 'मुख्य रस्त्यावर पाईपमधून पाणी गळत आहे. खूप पाणी वाया जात आहे.',
    status: 'in_progress',
    date: '15 May 2026',
    location: 'वार्ड ३, मुख्य रस्ता',
    timeline: [
      { status: 'submitted', label: 'तक्रार दाखल', date: '15 May 2026', done: true },
      { status: 'assigned',  label: 'कर्मचारी नियुक्त',  date: '16 May 2026', done: true },
      { status: 'in_progress', label: 'काम सुरू',    date: '17 May 2026', done: true },
      { status: 'resolved',  label: 'निराकरण',       date: 'प्रतीक्षेत',  done: false },
    ],
  },
  {
    id: 'c002',
    number: 'CMP-2026-0076',
    category: 'street_light',
    categoryIcon: 'bulb',
    categoryColor: '#fbbf24',
    categoryLabel: 'पथदीप',
    description: 'शाळेसमोरील पथदीप ३ दिवसांपासून बंद आहे.',
    status: 'resolved',
    date: '10 May 2026',
    location: 'वार्ड १, शाळा परिसर',
    timeline: [
      { status: 'submitted',   label: 'तक्रार दाखल',  date: '10 May 2026', done: true },
      { status: 'assigned',    label: 'कर्मचारी नियुक्त', date: '11 May 2026', done: true },
      { status: 'in_progress', label: 'काम सुरू',     date: '12 May 2026', done: true },
      { status: 'resolved',    label: 'निराकरण',      date: '13 May 2026', done: true },
    ],
  },
  {
    id: 'c003',
    number: 'CMP-2026-0065',
    category: 'garbage',
    categoryIcon: 'trash',
    categoryColor: '#22c55e',
    categoryLabel: 'कचरा',
    description: 'बाजाराजवळ कचऱ्याचा ढीग साचला आहे.',
    status: 'pending',
    date: '5 May 2026',
    location: 'वार्ड २, बाजार पेठ',
    timeline: [
      { status: 'submitted', label: 'तक्रार दाखल', date: '5 May 2026',  done: true },
      { status: 'assigned',  label: 'कर्मचारी नियुक्त', date: 'प्रतीक्षेत', done: false },
      { status: 'in_progress', label: 'काम सुरू',   date: 'प्रतीक्षेत', done: false },
      { status: 'resolved',  label: 'निराकरण',      date: 'प्रतीक्षेत', done: false },
    ],
  },
];

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: string }> = {
  pending:     { label: 'प्रतीक्षेत',  color: '#b45309', bg: '#fef3c7', icon: 'time-outline'     },
  assigned:    { label: 'नियुक्त',    color: '#1d4ed8', bg: '#dbeafe', icon: 'person-outline'   },
  in_progress: { label: 'प्रगतीत',   color: '#0F4C35', bg: '#dcfce7', icon: 'sync-outline'     },
  resolved:    { label: 'निराकरण',   color: '#15803d', bg: '#dcfce7', icon: 'checkmark-circle' },
  closed:      { label: 'बंद',        color: '#6b7280', bg: '#f3f4f6', icon: 'close-circle'     },
};

export default function ComplaintDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, fonts, radius, shadow, isDark } = useTheme();

  const complaint = MOCK_COMPLAINTS.find((c) => c.id === id) ?? MOCK_COMPLAINTS[0];
  const sc = STATUS_CONFIG[complaint.status] ?? STATUS_CONFIG.pending;

  const gradientColors: [string, string] = isDark
    ? ['#0a0f1a', '#0d1520']
    : ['#dc2626', '#ef4444'];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient colors={gradientColors} style={{ padding: 20, paddingBottom: 24, gap: 14 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ flex: 1, fontSize: 13, fontFamily: fonts.medium, color: 'rgba(255,255,255,0.75)' }}>
            तक्रार तपशील
          </Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 14 }}>
          <View style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            backgroundColor: 'rgba(255,255,255,0.2)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name={complaint.categoryIcon as any} size={28} color="#fff" />
          </View>
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Text style={{ fontSize: 18, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
              {complaint.categoryLabel}
            </Text>
            <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.75)' }}>
              {complaint.number}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}
      >
        {/* Status badge */}
        <Animated.View entering={FadeInDown.delay(60).springify()}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              backgroundColor: sc.bg,
              borderRadius: radius.full,
              paddingHorizontal: 14,
              paddingVertical: 7,
            }}>
              <Ionicons name={sc.icon as any} size={14} color={sc.color} />
              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: sc.color }}>
                {sc.label}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="calendar-outline" size={13} color={colors.textTertiary} />
              <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: colors.textSecondary }}>
                {complaint.date}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Description */}
        <Animated.View entering={FadeInDown.delay(100).springify()}>
          <View style={{
            backgroundColor: colors.card,
            borderRadius: radius.xl,
            padding: 18,
            borderWidth: 1,
            borderColor: colors.borderLight,
            ...shadow.sm,
            gap: 8,
          }}>
            <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.textTertiary }}>
              तक्रारीचे वर्णन
            </Text>
            <Text style={{ fontSize: 15, fontFamily: fonts.regular, color: colors.text, lineHeight: 24 }}>
              {complaint.description}
            </Text>
          </View>
        </Animated.View>

        {/* Location */}
        <Animated.View entering={FadeInDown.delay(140).springify()}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            backgroundColor: colors.card,
            borderRadius: radius.lg,
            padding: 14,
            borderWidth: 1,
            borderColor: colors.borderLight,
          }}>
            <Ionicons name="location" size={18} color="#ef4444" />
            <Text style={{ fontSize: 14, fontFamily: fonts.medium, color: colors.text }}>
              {complaint.location}
            </Text>
          </View>
        </Animated.View>

        {/* Timeline */}
        <Animated.View entering={FadeInDown.delay(180).springify()}>
          <View style={{
            backgroundColor: colors.card,
            borderRadius: radius.xl,
            padding: 18,
            borderWidth: 1,
            borderColor: colors.borderLight,
            ...shadow.sm,
            gap: 4,
          }}>
            <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text, marginBottom: 10 }}>
              प्रगती
            </Text>
            {complaint.timeline.map((step, idx) => (
              <View key={idx} style={{ flexDirection: 'row', gap: 14 }}>
                <View style={{ alignItems: 'center', width: 24 }}>
                  <View style={{
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    backgroundColor: step.done ? '#0F4C35' : colors.border,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Ionicons
                      name={step.done ? 'checkmark' : 'ellipse-outline'}
                      size={12}
                      color={step.done ? '#fff' : colors.textTertiary}
                    />
                  </View>
                  {idx < complaint.timeline.length - 1 && (
                    <View style={{
                      width: 2,
                      flex: 1,
                      backgroundColor: step.done ? '#0F4C35' : colors.border,
                      marginVertical: 3,
                      minHeight: 24,
                    }} />
                  )}
                </View>
                <View style={{ flex: 1, paddingBottom: idx < complaint.timeline.length - 1 ? 8 : 0 }}>
                  <Text style={{
                    fontSize: 13,
                    fontFamily: step.done ? fonts.semiBold : fonts.regular,
                    color: step.done ? colors.text : colors.textTertiary,
                  }}>
                    {step.label}
                  </Text>
                  <Text style={{ fontSize: 11, fontFamily: fonts.regular, color: colors.textTertiary }}>
                    {step.date}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Back */}
        <Animated.View entering={FadeInDown.delay(240).springify()}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              padding: 16,
              borderRadius: radius.xl,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
            }}
          >
            <Ionicons name="arrow-back" size={18} color={colors.textSecondary} />
            <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.textSecondary }}>
              मागे जा
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}
