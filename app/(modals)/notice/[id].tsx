import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useTranslation } from 'react-i18next';
import * as Speech from 'expo-speech';

const ALL_NOTICES = [
  {
    id: 'n1',
    title: 'ग्रामसभा बैठक - २५ मे २०२६',
    body: 'या महिन्याची ग्रामसभा बैठक दिनांक २५ मे रोजी सायंकाळी ५ वाजता ग्रामपंचायत कार्यालयात होईल. सर्व ग्रामस्थांना उपस्थित राहणे आवश्यक आहे. बैठकीमध्ये रस्ता दुरुस्ती, पाणी पुरवठा आणि नवीन शाळा इमारतीचे प्रस्ताव चर्चेसाठी ठेवण्यात येतील.',
    type: 'gramSabha',
    typeLabel: 'ग्रामसभा',
    date: '18 May 2026',
    author: 'ग्रामसेवक',
    isPinned: true,
    icon: 'people',
    color: '#0F4C35',
    isEmergency: false,
  },
  {
    id: 'n2',
    title: 'मालमत्ता कर भरणे - अंतिम तारीख ३१ मे',
    body: 'सर्व ग्रामस्थांना कळविण्यात येते की, मालमत्ता कर भरण्याची अंतिम तारीख ३१ मे २०२६ आहे. या तारखेनंतर दंड आकारला जाईल. थकबाकी असलेल्या नागरिकांना विनंती आहे की लवकरात लवकर कर भरावा. ऑनलाईन भरणा "देयके" विभागातून करता येईल.',
    type: 'payment',
    typeLabel: 'देयक',
    date: '15 May 2026',
    author: 'तलाठी',
    isPinned: false,
    icon: 'card',
    color: '#f59e0b',
    isEmergency: false,
  },
  {
    id: 'n3',
    title: 'पाणी पुरवठा बंद - दुरुस्ती कामासाठी',
    body: 'उद्या दिनांक १९ मे रोजी सकाळी ६ ते दुपारी २ वाजेपर्यंत पाणी पुरवठा बंद राहील. पाण्याची पाइपलाइन दुरुस्तीचे काम चालू आहे. सर्व नागरिकांना विनंती आहे की आज रात्रीच पुरेसे पाणी साठवून ठेवावे.',
    type: 'emergency',
    typeLabel: 'आणीबाणी',
    date: '18 May 2026',
    author: 'ग्रामपंचायत',
    isPinned: true,
    icon: 'alert',
    color: '#dc2626',
    isEmergency: true,
  },
  {
    id: 'n4',
    title: 'शाळेत पालक-शिक्षक बैठक',
    body: 'जिल्हा परिषद शाळेत पालक-शिक्षक बैठक दिनांक २२ मे रोजी सकाळी ११ वाजता होईल. सर्व पालकांना उपस्थित राहण्याची विनंती आहे. मुलांच्या प्रगतीबद्दल चर्चा होईल.',
    type: 'notice',
    typeLabel: 'सूचना',
    date: '14 May 2026',
    author: 'मुख्याध्यापक',
    isPinned: false,
    icon: 'school',
    color: '#8b5cf6',
    isEmergency: false,
  },
  {
    id: 'n5',
    title: 'आरोग्य शिबिर - मोफत तपासणी',
    body: 'दिनांक २० मे रोजी ग्रामपंचायत प्रांगणात मोफत आरोग्य शिबिर आयोजित करण्यात आले आहे. रक्तदाब, मधुमेह, दृष्टी तपासणी व इतर सेवा मोफत उपलब्ध राहतील. सकाळी ९ ते दुपारी ४ वाजेपर्यंत शिबिर चालेल.',
    type: 'notice',
    typeLabel: 'सूचना',
    date: '13 May 2026',
    author: 'आरोग्य अधिकारी',
    isPinned: false,
    icon: 'medical',
    color: '#06b6d4',
    isEmergency: false,
  },
];

// Also handle home screen announcements
const ANNOUNCEMENTS: typeof ALL_NOTICES = [
  {
    id: 'a1',
    title: 'ग्रामसभा बैठक - २५ मे',
    body: 'या महिन्याची ग्रामसभा बैठक दिनांक २५ मे रोजी सायंकाळी ५ वाजता ग्रामपंचायत कार्यालयात होईल. सर्व ग्रामस्थांना उपस्थित राहणे आवश्यक आहे. बैठकीमध्ये रस्ता दुरुस्ती, पाणी पुरवठा आणि नवीन शाळा इमारतीचे प्रस्ताव चर्चेसाठी ठेवण्यात येतील.',
    type: 'gramSabha',
    typeLabel: 'ग्रामसभा',
    date: '18 May 2026',
    author: 'ग्रामसेवक',
    isPinned: true,
    icon: 'people',
    color: '#0F4C35',
    isEmergency: false,
  },
  {
    id: 'a2',
    title: '🚨 पाणी बंद - उद्या सकाळी ६-२',
    body: 'उद्या दिनांक १९ मे रोजी सकाळी ६ ते दुपारी २ वाजेपर्यंत पाणी पुरवठा बंद राहील. पाण्याची पाइपलाइन दुरुस्तीचे काम चालू आहे. सर्व नागरिकांना विनंती आहे की आज रात्रीच पुरेसे पाणी साठवून ठेवावे.',
    type: 'emergency',
    typeLabel: 'आणीबाणी',
    date: '18 May 2026',
    author: 'ग्रामपंचायत',
    isPinned: true,
    icon: 'alert',
    color: '#dc2626',
    isEmergency: true,
  },
];

const ALL_ITEMS = [...ALL_NOTICES, ...ANNOUNCEMENTS];

const TYPE_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  gramSabha: { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
  payment:   { bg: '#fef3c7', text: '#b45309', border: '#fcd34d' },
  emergency: { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' },
  notice:    { bg: '#ede9fe', text: '#7c3aed', border: '#c4b5fd' },
};

export default function NoticeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, fonts, radius, shadow, isDark } = useTheme();
  const { i18n } = useTranslation();
  const [isSpeaking, setIsSpeaking] = useState(false);

  const notice = ALL_ITEMS.find((n) => n.id === id) ?? ALL_ITEMS[0];

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  const handleListen = async () => {
    if (isSpeaking) {
      await Speech.stop();
      setIsSpeaking(false);
      return;
    }

    const isSpeechAvailable = await Speech.isSpeakingAsync();
    if (isSpeechAvailable) {
      await Speech.stop();
    }

    const lang = i18n.language === 'mr' ? 'mr-IN' : i18n.language === 'hi' ? 'hi-IN' : 'mr-IN';
    const textToRead = `${notice.title}. ${notice.body}`;

    setIsSpeaking(true);
    Speech.speak(textToRead, {
      language: lang,
      pitch: 1.0,
      rate: 0.85,
      onDone: () => setIsSpeaking(false),
      onError: () => {
        setIsSpeaking(false);
        Alert.alert('Speech Error', 'Unable to read aloud. Please check device settings.');
      },
    });
  };

  const typeStyle = TYPE_COLORS[notice.type] ?? TYPE_COLORS.notice;
  const gradientColors: [string, string] = notice.isEmergency
    ? ['#7f1d1d', '#dc2626']
    : isDark
    ? ['#0a0f1a', '#0d1520']
    : [notice.color, `${notice.color}cc`];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient colors={gradientColors} style={{ padding: 20, paddingBottom: 24, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ flex: 1, fontSize: 13, fontFamily: fonts.medium, color: 'rgba(255,255,255,0.75)' }}>
            {notice.typeLabel}
          </Text>
          <TouchableOpacity
            onPress={handleListen}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              backgroundColor: isSpeaking ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.2)',
              borderRadius: radius.full,
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.35)',
            }}
          >
            <Ionicons name={isSpeaking ? 'stop-circle' : 'volume-high'} size={16} color="#fff" />
            <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: '#fff' }}>
              {isSpeaking ? 'थांबवा' : 'ऐका'}
            </Text>
          </TouchableOpacity>
        </View>

        {notice.isEmergency && (
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            backgroundColor: 'rgba(255,255,255,0.15)',
            borderRadius: radius.md,
            padding: 8,
          }}>
            <Ionicons name="warning" size={16} color="#fbbf24" />
            <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: '#fbbf24' }}>
              EMERGENCY NOTICE • आणीबाणी सूचना
            </Text>
          </View>
        )}

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            backgroundColor: 'rgba(255,255,255,0.2)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name={notice.icon as any} size={26} color="#fff" />
          </View>
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Text style={{ fontSize: 17, fontFamily: 'Poppins_700Bold', color: '#fff', lineHeight: 24 }}>
              {notice.title}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}
      >
        {/* Meta row */}
        <Animated.View entering={FadeInDown.delay(80).springify()}>
          <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="person-outline" size={14} color={colors.textTertiary} />
              <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.textSecondary }}>
                {notice.author}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="calendar-outline" size={14} color={colors.textTertiary} />
              <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.textSecondary }}>
                {notice.date}
              </Text>
            </View>
            <View style={{
              backgroundColor: typeStyle.bg,
              borderRadius: radius.full,
              paddingHorizontal: 10,
              paddingVertical: 3,
              borderWidth: 1,
              borderColor: typeStyle.border,
            }}>
              <Text style={{ fontSize: 11, fontFamily: fonts.semiBold, color: typeStyle.text }}>
                {notice.typeLabel}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Body */}
        <Animated.View entering={FadeInDown.delay(140).springify()}>
          <View style={{
            backgroundColor: colors.card,
            borderRadius: radius.xl,
            padding: 20,
            borderWidth: 1,
            borderColor: colors.borderLight,
            ...shadow.sm,
          }}>
            <Text style={{
              fontSize: 16,
              fontFamily: fonts.regular,
              color: colors.text,
              lineHeight: 28,
            }}>
              {notice.body}
            </Text>
          </View>
        </Animated.View>

        {/* Listen info */}
        <Animated.View entering={FadeInDown.delay(200).springify()}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 10,
            backgroundColor: colors.primaryMuted,
            borderRadius: radius.lg,
            padding: 14,
            borderWidth: 1,
            borderColor: `${colors.primary}25`,
          }}>
            <View style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Ionicons name="volume-high" size={18} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.primary }}>
                AI वाचन सुविधा उपलब्ध
              </Text>
              <Text style={{ fontSize: 11, fontFamily: fonts.regular, color: colors.textSecondary, lineHeight: 16 }}>
                वरील "ऐका" बटण दाबून ही सूचना मराठीत ऐकता येईल
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Back button */}
        <Animated.View entering={FadeInDown.delay(260).springify()}>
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
