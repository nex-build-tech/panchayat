import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useAuthStore } from '@store/authStore';

const APPLICATIONS = [
  {
    id: 'app1',
    service: 'Birth Certificate',
    serviceMr: 'जन्म प्रमाणपत्र',
    serviceId: 'birth',
    number: 'GP-2026-0042',
    status: 'approved',
    date: '12 May 2026',
    approvedDate: '16 May 2026',
    icon: 'person-add',
    color: '#3b82f6',
    gradient: ['#1d4ed8', '#3b82f6'] as [string, string],
    details: {
      childName: 'राहुल पाटील',
      dob: '05 Jan 2026',
      fatherName: 'सचिन पाटील',
      motherName: 'सुनिता पाटील',
      village: 'आंबोली',
      registrationNo: 'BRT-2026-AML-0042',
    },
    fee: '₹50',
    timeline: [
      { label: 'अर्ज दाखल',     date: '12 May 2026', done: true,  icon: 'document-text' },
      { label: 'पेमेंट पूर्ण',   date: '12 May 2026', done: true,  icon: 'card' },
      { label: 'सत्यापन',        date: '14 May 2026', done: true,  icon: 'search' },
      { label: 'मंजूर',          date: '16 May 2026', done: true,  icon: 'checkmark-circle' },
      { label: 'डाउनलोड तयार',   date: '16 May 2026', done: true,  icon: 'cloud-download' },
    ],
  },
  {
    id: 'app2',
    service: 'Income Certificate',
    serviceMr: 'उत्पन्न प्रमाणपत्र',
    serviceId: 'income',
    number: 'GP-2026-0038',
    status: 'processing',
    date: '8 May 2026',
    approvedDate: null,
    icon: 'cash',
    color: '#22c55e',
    gradient: ['#16a34a', '#22c55e'] as [string, string],
    details: null,
    fee: '₹20',
    timeline: [
      { label: 'अर्ज दाखल',     date: '8 May 2026',  done: true,  icon: 'document-text' },
      { label: 'पेमेंट पूर्ण',   date: '8 May 2026',  done: true,  icon: 'card' },
      { label: 'सत्यापन',        date: 'प्रगतीत...',  done: false, icon: 'search' },
      { label: 'मंजूर',          date: 'प्रतीक्षेत',  done: false, icon: 'checkmark-circle' },
      { label: 'डाउनलोड तयार',   date: 'प्रतीक्षेत',  done: false, icon: 'cloud-download' },
    ],
  },
  {
    id: 'app3',
    service: 'Domicile Certificate',
    serviceMr: 'अधिवास प्रमाणपत्र',
    serviceId: 'domicile',
    number: 'GP-2026-0031',
    status: 'pending',
    date: '2 May 2026',
    approvedDate: null,
    icon: 'location',
    color: '#f97316',
    gradient: ['#c2410c', '#f97316'] as [string, string],
    details: null,
    fee: '₹30',
    timeline: [
      { label: 'अर्ज दाखल',     date: '2 May 2026',  done: true,  icon: 'document-text' },
      { label: 'पेमेंट प्रतीक्षेत', date: 'प्रतीक्षेत', done: false, icon: 'card' },
      { label: 'सत्यापन',        date: 'प्रतीक्षेत',  done: false, icon: 'search' },
      { label: 'मंजूर',          date: 'प्रतीक्षेत',  done: false, icon: 'checkmark-circle' },
      { label: 'डाउनलोड तयार',   date: 'प्रतीक्षेत',  done: false, icon: 'cloud-download' },
    ],
  },
];

const STATUS_CONFIG = {
  approved:   { label: 'मंजूर',    color: '#15803d', bg: '#dcfce7' },
  processing: { label: 'प्रगतीत',  color: '#1d4ed8', bg: '#dbeafe' },
  pending:    { label: 'प्रतीक्षेत', color: '#b45309', bg: '#fef3c7' },
};

export default function DocumentScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors, fonts, radius, shadow, isDark } = useTheme();
  const { user } = useAuthStore();
  const [downloading, setDownloading] = useState(false);

  const app = APPLICATIONS.find((a) => a.id === id) ?? APPLICATIONS[0];
  const sc = STATUS_CONFIG[app.status as keyof typeof STATUS_CONFIG];
  const isApproved = app.status === 'approved';

  const handleDownload = async () => {
    setDownloading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setDownloading(false);
    Alert.alert(
      'डाउनलोड पूर्ण',
      `${app.service} (${app.number}) डाउनलोड झाले आहे.\n\nDocument saved to your device.`,
      [{ text: 'ठीक आहे' }]
    );
  };

  const handleShare = async () => {
    try {
      await Share.share({
        title: app.service,
        message: `${app.service}\nApplication No: ${app.number}\nApproved: ${app.approvedDate}\nIssued to: ${user?.name ?? 'Citizen'}\nVillage: ${user?.village ?? 'Village'}\n\nSmart Gram Panchayat`,
      });
    } catch (_) {}
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient colors={app.gradient} style={{ padding: 20, paddingBottom: 24, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={{ flex: 1, fontSize: 13, fontFamily: fonts.medium, color: 'rgba(255,255,255,0.75)' }}>
            अर्ज स्थिती
          </Text>
          {isApproved && (
            <TouchableOpacity onPress={handleShare} style={{
              backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20,
              paddingHorizontal: 14, paddingVertical: 7,
              flexDirection: 'row', alignItems: 'center', gap: 6,
            }}>
              <Ionicons name="share-social" size={14} color="#fff" />
              <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: '#fff' }}>Share</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={{ flexDirection: 'row', gap: 14, alignItems: 'center' }}>
          <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name={app.icon as any} size={28} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 18, fontFamily: 'Poppins_700Bold', color: '#fff' }}>{app.serviceMr}</Text>
            <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.75)' }}>{app.service}</Text>
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: radius.lg, padding: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', fontFamily: fonts.regular }}>Application No.</Text>
            <Text style={{ fontSize: 12, color: '#fff', fontFamily: fonts.semiBold, marginTop: 2 }}>{app.number}</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: radius.lg, padding: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', fontFamily: fonts.regular }}>Applied On</Text>
            <Text style={{ fontSize: 12, color: '#fff', fontFamily: fonts.semiBold, marginTop: 2 }}>{app.date}</Text>
          </View>
          <View style={{ flex: 1, backgroundColor: sc.bg + '60', borderRadius: radius.lg, padding: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', fontFamily: fonts.regular }}>Status</Text>
            <Text style={{ fontSize: 12, color: '#fff', fontFamily: 'Poppins_700Bold', marginTop: 2 }}>{sc.label}</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}>

        {/* ── Digital Certificate (only when approved) ── */}
        {isApproved && app.details && (
          <Animated.View entering={FadeInDown.delay(60).springify()}>
            <View style={{
              backgroundColor: colors.card,
              borderRadius: radius.xl,
              overflow: 'hidden',
              borderWidth: 1.5,
              borderColor: app.color + '40',
              ...shadow.md,
            }}>
              {/* Certificate header stripe */}
              <LinearGradient colors={app.gradient} style={{ padding: 16, alignItems: 'center', gap: 4 }}>
                <Text style={{ fontSize: 11, fontFamily: fonts.semiBold, color: 'rgba(255,255,255,0.75)', letterSpacing: 2 }}>
                  GOVERNMENT OF INDIA
                </Text>
                <Text style={{ fontSize: 16, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
                  {app.service.toUpperCase()}
                </Text>
                <Text style={{ fontSize: 11, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.75)' }}>
                  ग्रामपंचायत डिजिटल प्रमाणपत्र
                </Text>
              </LinearGradient>

              {/* Certificate body */}
              <View style={{ padding: 18, gap: 14 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                    Reg. No.
                  </Text>
                  <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: colors.text }}>
                    {app.details.registrationNo}
                  </Text>
                </View>

                <View style={{ height: 1, backgroundColor: colors.borderLight }} />

                {[
                  { label: 'Child Name / नाव', value: app.details.childName },
                  { label: 'Date of Birth / जन्म तारीख', value: app.details.dob },
                  { label: "Father's Name / वडिलांचे नाव", value: app.details.fatherName },
                  { label: "Mother's Name / आईचे नाव", value: app.details.motherName },
                  { label: 'Village / गाव', value: app.details.village },
                ].map((row, i) => (
                  <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular, flex: 1 }}>
                      {row.label}
                    </Text>
                    <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.text, textAlign: 'right' }}>
                      {row.value}
                    </Text>
                  </View>
                ))}

                <View style={{ height: 1, backgroundColor: colors.borderLight }} />

                {/* Seal + approval */}
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ alignItems: 'center', gap: 4 }}>
                    <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: app.color + '20', borderWidth: 2, borderColor: app.color + '60', alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name="shield-checkmark" size={22} color={app.color} />
                    </View>
                    <Text style={{ fontSize: 9, color: colors.textTertiary, fontFamily: fonts.regular, textAlign: 'center' }}>
                      Digital Seal
                    </Text>
                  </View>
                  <View style={{ alignItems: 'flex-end', gap: 2 }}>
                    <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>Issued On</Text>
                    <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.text }}>{app.approvedDate}</Text>
                    <Text style={{ fontSize: 10, color: colors.textTertiary, fontFamily: fonts.regular }}>Gram Panchayat</Text>
                  </View>
                </View>

                <View style={{ backgroundColor: colors.successBg, borderRadius: radius.md, padding: 10, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                  <Text style={{ fontSize: 11, fontFamily: fonts.medium, color: colors.success, flex: 1 }}>
                    Digitally verified by Gram Panchayat Office
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>
        )}

        {/* ── Timeline ── */}
        <Animated.View entering={FadeInDown.delay(isApproved ? 120 : 60).springify()}>
          <View style={{ backgroundColor: colors.card, borderRadius: radius.xl, padding: 18, borderWidth: 1, borderColor: colors.borderLight, ...shadow.sm, gap: 4 }}>
            <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text, marginBottom: 10 }}>
              अर्जाची प्रगती
            </Text>
            {app.timeline.map((step, idx) => (
              <View key={idx} style={{ flexDirection: 'row', gap: 14 }}>
                <View style={{ alignItems: 'center', width: 28 }}>
                  <View style={{
                    width: 28, height: 28, borderRadius: 14,
                    backgroundColor: step.done ? app.color : colors.border,
                    alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Ionicons
                      name={step.done ? step.icon as any : 'ellipse-outline'}
                      size={13}
                      color={step.done ? '#fff' : colors.textTertiary}
                    />
                  </View>
                  {idx < app.timeline.length - 1 && (
                    <View style={{ width: 2, flex: 1, backgroundColor: step.done ? app.color + '60' : colors.border, marginVertical: 3, minHeight: 20 }} />
                  )}
                </View>
                <View style={{ flex: 1, paddingBottom: idx < app.timeline.length - 1 ? 6 : 0, justifyContent: 'center' }}>
                  <Text style={{ fontSize: 13, fontFamily: step.done ? fonts.semiBold : fonts.regular, color: step.done ? colors.text : colors.textTertiary }}>
                    {step.label}
                  </Text>
                  <Text style={{ fontSize: 11, fontFamily: fonts.regular, color: colors.textTertiary }}>{step.date}</Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ── Pending Payment Banner ── */}
        {app.status === 'pending' && (
          <Animated.View entering={FadeInDown.delay(120).springify()}>
            <TouchableOpacity
              onPress={() => router.push('/(modals)/payments' as any)}
              style={{ backgroundColor: '#fef3c7', borderRadius: radius.xl, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: '#fcd34d' }}
            >
              <View style={{ width: 42, height: 42, borderRadius: 21, backgroundColor: '#fbbf24', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name="card" size={20} color="#fff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: '#b45309' }}>
                  पेमेंट प्रतीक्षेत
                </Text>
                <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: '#92400e' }}>
                  Application fee {app.fee} — Pay now to proceed
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#b45309" />
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* ── Download Button (only when approved) ── */}
        {isApproved && (
          <Animated.View entering={FadeInDown.delay(180).springify()}>
            <TouchableOpacity
              onPress={handleDownload}
              disabled={downloading}
              style={{ borderRadius: radius.xl, overflow: 'hidden' }}
            >
              <LinearGradient colors={app.gradient} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 16 }}>
                <Ionicons name={downloading ? 'cloud-download' : 'download'} size={22} color="#fff" />
                <Text style={{ fontSize: 16, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
                  {downloading ? 'Downloading...' : 'PDF डाउनलोड करा'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* ── Info note for processing ── */}
        {app.status === 'processing' && (
          <Animated.View entering={FadeInDown.delay(120).springify()}>
            <View style={{ backgroundColor: colors.primaryMuted, borderRadius: radius.lg, padding: 14, flexDirection: 'row', gap: 10, borderWidth: 1, borderColor: colors.primary + '25' }}>
              <Ionicons name="time" size={18} color={colors.primary} style={{ marginTop: 1 }} />
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.primary }}>
                  प्रक्रिया सुरू आहे
                </Text>
                <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: colors.textSecondary, lineHeight: 18 }}>
                  Your application is being verified. You will receive an SMS notification once approved. Expected: 2-3 working days.
                </Text>
              </View>
            </View>
          </Animated.View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
