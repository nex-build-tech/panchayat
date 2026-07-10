import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Linking,
  Platform,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';

const EMERGENCY_CONTACTS = [
  {
    id: 'ambulance',
    labelKey: 'emergency.ambulance',
    number: '108',
    icon: 'medkit',
    colors: ['#dc2626', '#ef4444'] as [string, string],
    description: 'National Ambulance Service',
    pulse: true,
  },
  {
    id: 'police',
    labelKey: 'emergency.police',
    number: '100',
    icon: 'shield',
    colors: ['#1d4ed8', '#3b82f6'] as [string, string],
    description: 'Police Emergency',
    pulse: false,
  },
  {
    id: 'fire',
    labelKey: 'emergency.fireBrigade',
    number: '101',
    icon: 'flame',
    colors: ['#d97706', '#f97316'] as [string, string],
    description: 'Fire Emergency',
    pulse: false,
  },
  {
    id: 'hospital',
    labelKey: 'emergency.hospital',
    number: '0232-123456',
    icon: 'medical',
    colors: ['#0891b2', '#06b6d4'] as [string, string],
    description: 'Nearest Government Hospital',
    pulse: false,
  },
  {
    id: 'panchayat',
    labelKey: 'emergency.panchayat',
    number: '9876543210',
    icon: 'business',
    colors: ['#0F4C35', '#1a9f56'] as [string, string],
    description: 'Gram Panchayat Office',
    pulse: false,
  },
];

function PulsingRing() {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.8);

  React.useEffect(() => {
    scale.value = withRepeat(withTiming(1.5, { duration: 1000 }), -1, true);
    opacity.value = withRepeat(withTiming(0, { duration: 1000 }), -1, true);
  }, []);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#ef444440',
  }));

  return <Animated.View style={animStyle} />;
}

function EmergencyCard({
  contact,
  delay,
}: {
  contact: typeof EMERGENCY_CONTACTS[0];
  delay: number;
}) {
  const { t } = useTranslation();
  const { colors, fonts, radius, shadow } = useTheme();

  const handleCall = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    Alert.alert(
      t('emergency.confirm', { name: t(contact.labelKey as any) }),
      contact.number,
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('emergency.dial'),
          style: 'destructive',
          onPress: () => Linking.openURL(`tel:${contact.number}`),
        },
      ]
    );
  };

  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()}>
      <TouchableOpacity onPress={handleCall} activeOpacity={0.88}>
        <LinearGradient
          colors={contact.colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            borderRadius: radius['2xl'],
            padding: 18,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 16,
          }}
        >
          <View style={{ position: 'relative', width: 56, height: 56 }}>
            {contact.pulse && <PulsingRing />}
            <View style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: 'rgba(255,255,255,0.2)',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 2,
              borderColor: 'rgba(255,255,255,0.35)',
            }}>
              <Ionicons name={contact.icon as any} size={26} color="#fff" />
            </View>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 17, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
              {t(contact.labelKey as any)}
            </Text>
            <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', fontFamily: fonts.regular }}>
              {contact.description}
            </Text>
            <Text style={{ fontSize: 14, fontFamily: 'Poppins_600SemiBold', color: '#fff', marginTop: 4 }}>
              {contact.number}
            </Text>
          </View>

          <View style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: 'rgba(255,255,255,0.2)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name="call" size={20} color="#fff" />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function EmergencyScreen() {
  const { t } = useTranslation();
  const { colors, fonts, isDark } = useTheme();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? colors.background : '#fff1f2' }}>
      {/* Header */}
      <View style={{ padding: 20, paddingBottom: 0 }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 16 }}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>

        <View style={{ marginBottom: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <View style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: '#fee2e2',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Ionicons name="warning" size={22} color="#dc2626" />
            </View>
            <View>
              <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: colors.text }}>
                {t('emergency.title')} 🚨
              </Text>
              <Text style={{ fontSize: 13, color: colors.textSecondary, fontFamily: fonts.regular }}>
                {t('emergency.subtitle')}
              </Text>
            </View>
          </View>
        </View>

        <View style={{
          backgroundColor: '#fee2e2',
          borderRadius: 12,
          padding: 12,
          flexDirection: 'row',
          gap: 8,
          marginBottom: 20,
        }}>
          <Ionicons name="information-circle" size={16} color="#dc2626" />
          <Text style={{ fontSize: 12, color: '#dc2626', fontFamily: fonts.regular, flex: 1, lineHeight: 18 }}>
            For life-threatening emergencies call 112. Tap any card to call immediately.
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: 40,
          gap: 12,
        }}
        showsVerticalScrollIndicator={false}
      >
        {EMERGENCY_CONTACTS.map((contact, idx) => (
          <EmergencyCard key={contact.id} contact={contact} delay={idx * 70} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
