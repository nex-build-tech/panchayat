import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@hooks/useTheme';
import { Badge } from '@components/ui/Badge';
import { Card } from '@components/ui/Card';

const NOTICE_TYPES = [
  { id: 'all',        label: 'All',        icon: 'apps' },
  { id: 'gramSabha',  label: 'Gram Sabha', icon: 'people' },
  { id: 'payment',    label: 'Payment',    icon: 'card' },
  { id: 'notice',     label: 'Notice',     icon: 'document-text' },
  { id: 'emergency',  label: 'Emergency',  icon: 'alert' },
];

const ALL_NOTICES = [
  {
    id: 'n1',
    title: 'ग्रामसभा बैठक - २५ मे २०२६',
    body: 'या महिन्याची ग्रामसभा बैठक दिनांक २५ मे रोजी सायंकाळी ५ वाजता ग्रामपंचायत कार्यालयात होईल. सर्व ग्रामस्थांना उपस्थित राहणे आवश्यक आहे.',
    type: 'gramSabha',
    date: '2026-05-18',
    author: 'ग्रामसेवक',
    isPinned: true,
    hasAttachment: false,
    icon: 'people',
    color: '#0F4C35',
    isEmergency: false,
  },
  {
    id: 'n2',
    title: 'मालमत्ता कर भरणे - अंतिम तारीख ३१ मे',
    body: 'सर्व ग्रामस्थांना कळविण्यात येते की, मालमत्ता कर भरण्याची अंतिम तारीख ३१ मे २०२६ आहे. या तारखेनंतर दंड आकारला जाईल.',
    type: 'payment',
    date: '2026-05-15',
    author: 'तलाठी',
    isPinned: false,
    hasAttachment: true,
    icon: 'card',
    color: '#f59e0b',
    isEmergency: false,
  },
  {
    id: 'n3',
    title: '🚨 पाणी पुरवठा बंद - दुरुस्ती कामासाठी',
    body: 'उद्या दिनांक १९ मे रोजी सकाळी ६ ते दुपारी २ वाजेपर्यंत पाणी पुरवठा बंद राहील. पाणी साठवून ठेवा.',
    type: 'emergency',
    date: '2026-05-18',
    author: 'ग्रामपंचायत',
    isPinned: true,
    hasAttachment: false,
    icon: 'alert',
    color: '#dc2626',
    isEmergency: true,
  },
  {
    id: 'n4',
    title: 'शाळेत पालक-शिक्षक बैठक',
    body: 'जिल्हा परिषद शाळेत पालक-शिक्षक बैठक दिनांक २२ मे रोजी सकाळी ११ वाजता होईल.',
    type: 'notice',
    date: '2026-05-14',
    author: 'मुख्याध्यापक',
    isPinned: false,
    hasAttachment: false,
    icon: 'school',
    color: '#8b5cf6',
    isEmergency: false,
  },
  {
    id: 'n5',
    title: 'आरोग्य शिबिर - मोफत तपासणी',
    body: 'दिनांक २० मे रोजी ग्रामपंचायत प्रांगणात मोफत आरोग्य शिबिर आयोजित करण्यात आले आहे.',
    type: 'notice',
    date: '2026-05-13',
    author: 'आरोग्य अधिकारी',
    isPinned: false,
    hasAttachment: true,
    icon: 'medical',
    color: '#06b6d4',
    isEmergency: false,
  },
];

export default function NoticesScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const [activeType, setActiveType] = useState('all');

  const filtered = ALL_NOTICES.filter((n) =>
    activeType === 'all' || n.type === activeType
  );

  const pinned = filtered.filter((n) => n.isPinned);
  const regular = filtered.filter((n) => !n.isPinned);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#1d4ed8', '#3b82f6']}
        style={{
          paddingTop: Platform.OS === 'ios' ? 56 : 44,
          paddingBottom: 20,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
        }}
      >
        <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: '#fff', marginBottom: 4 }}>
          {t('notices.title')}
        </Text>
        <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.75)' }}>
          {t('notices.announcements')}
        </Text>

        {/* Type filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8, paddingTop: 16 }}
        >
          {NOTICE_TYPES.map((type) => (
            <TouchableOpacity
              key={type.id}
              onPress={() => setActiveType(type.id)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: radius.full,
                backgroundColor: activeType === type.id
                  ? 'rgba(255,255,255,0.25)'
                  : 'rgba(255,255,255,0.1)',
                borderWidth: 1,
                borderColor: activeType === type.id
                  ? 'rgba(255,255,255,0.5)'
                  : 'rgba(255,255,255,0.15)',
              }}
            >
              <Ionicons
                name={type.icon as any}
                size={14}
                color={activeType === type.id ? '#fff' : 'rgba(255,255,255,0.65)'}
              />
              <Text style={{
                fontSize: 12,
                fontFamily: fonts.medium,
                color: activeType === type.id ? '#fff' : 'rgba(255,255,255,0.65)',
              }}>
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: Platform.OS === 'ios' ? 100 : 80,
          gap: 16,
        }}
      >
        {/* Pinned */}
        {pinned.length > 0 && (
          <View style={{ gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="pin" size={14} color={colors.accent} />
              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.accent }}>
                {t('notices.pinned')}
              </Text>
            </View>
            {pinned.map((notice, idx) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                delay={idx * 60}
                onPress={() => router.push(`/(modals)/notice/${notice.id}` as any)}
              />
            ))}
          </View>
        )}

        {/* Regular */}
        {regular.length > 0 && (
          <View style={{ gap: 10 }}>
            {regular.map((notice, idx) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                delay={pinned.length * 60 + idx * 60}
                onPress={() => router.push(`/(modals)/notice/${notice.id}` as any)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function NoticeCard({
  notice,
  delay,
  onPress,
}: {
  notice: typeof ALL_NOTICES[0];
  delay: number;
  onPress: () => void;
}) {
  const { colors, fonts, radius, shadow } = useTheme();

  return (
    <Animated.View entering={FadeInDown.delay(delay).springify()}>
      <Card variant="elevated" onPress={onPress}>
        {notice.isEmergency && (
          <View style={{
            backgroundColor: '#fee2e2',
            borderRadius: 8,
            padding: 6,
            marginBottom: 10,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
          }}>
            <Ionicons name="warning" size={14} color="#dc2626" />
            <Text style={{ fontSize: 11, color: '#dc2626', fontFamily: 'Poppins_600SemiBold' }}>
              EMERGENCY NOTICE
            </Text>
          </View>
        )}

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <View style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: `${notice.color}18`,
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Ionicons name={notice.icon as any} size={22} color={notice.color} />
          </View>

          <View style={{ flex: 1, gap: 6 }}>
            <Text style={{
              fontSize: 14,
              fontFamily: 'Poppins_600SemiBold',
              color: colors.text,
              lineHeight: 20,
            }}>
              {notice.title}
            </Text>
            <Text style={{
              fontSize: 12,
              fontFamily: 'Poppins_400Regular',
              color: colors.textSecondary,
              lineHeight: 18,
            }}
              numberOfLines={2}
            >
              {notice.body}
            </Text>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 4,
            }}>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <Badge
                  label={notice.type}
                  variant={
                    notice.type === 'emergency' ? 'error' :
                    notice.type === 'payment'   ? 'warning' :
                    notice.type === 'gramSabha' ? 'primary' : 'secondary'
                  }
                  size="sm"
                />
                {notice.hasAttachment && (
                  <Badge label="PDF" variant="info" size="sm" />
                )}
              </View>
              <Text style={{ fontSize: 10, color: colors.textTertiary, fontFamily: 'Poppins_400Regular' }}>
                {notice.date}
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </Animated.View>
  );
}
