import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { Input } from '@components/ui/Input';
import { Button } from '@components/ui/Button';
import { Card } from '@components/ui/Card';
import { Badge } from '@components/ui/Badge';
import Toast from 'react-native-toast-message';

const SERVICE_CONFIG: Record<string, {
  title: string; titleEn: string; icon: string; color: string;
  gradient: [string, string]; fields: string[]; docs: string[]; fee: string; time: string;
}> = {
  birth: {
    title: 'जन्म प्रमाणपत्र', titleEn: 'Birth Certificate',
    icon: 'person-add', color: '#3b82f6', gradient: ['#1d4ed8', '#3b82f6'],
    fields: ['Child Name', 'Date of Birth', 'Father Name', 'Mother Name', 'Hospital/Village'],
    docs: ['आधार कार्ड', 'रुग्णालय जन्म नोंद', 'रेशन कार्ड'],
    fee: '₹50', time: '7 working days',
  },
  death: {
    title: 'मृत्यू प्रमाणपत्र', titleEn: 'Death Certificate',
    icon: 'flower', color: '#6b7280', gradient: ['#374151', '#6b7280'],
    fields: ['Deceased Name', 'Date of Death', 'Age', 'Cause of Death', 'Next of Kin'],
    docs: ['आधार कार्ड', 'रुग्णालय मृत्यू नोंद', 'FIR (if applicable)'],
    fee: '₹50', time: '7 working days',
  },
  income: {
    title: 'उत्पन्न प्रमाणपत्र', titleEn: 'Income Certificate',
    icon: 'cash', color: '#22c55e', gradient: ['#16a34a', '#22c55e'],
    fields: ['Applicant Name', 'Annual Income', 'Occupation', 'Family Members'],
    docs: ['आधार कार्ड', 'रेशन कार्ड', 'स्वयंघोषणा पत्र'],
    fee: '₹20', time: '3 working days',
  },
  domicile: {
    title: 'अधिवास प्रमाणपत्र', titleEn: 'Domicile Certificate',
    icon: 'location', color: '#f97316', gradient: ['#c2410c', '#f97316'],
    fields: ['Full Name', 'Date of Birth', 'Years of Residence', 'Current Address'],
    docs: ['आधार कार्ड', 'रहिवासी पुरावा', 'शाळेचे दाखले (15 years)'],
    fee: '₹30', time: '5 working days',
  },
};

const schema = z.object({
  fullName:  z.string().min(2, 'Required'),
  dob:       z.string().optional(),
  fatherName:z.string().optional(),
  village:   z.string().optional(),
  mobile:    z.string().length(10, '10 digits required'),
  remarks:   z.string().optional(),
});
type Form = z.infer<typeof schema>;

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { t } = useTranslation();
  const { colors, fonts, radius, shadow, isDark } = useTheme();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState<'info' | 'form' | 'success'>('info');
  const [appNo, setAppNo] = useState('');

  const service = SERVICE_CONFIG[id ?? 'birth'] ?? SERVICE_CONFIG.birth;

  const { control, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: Form) => {
    setIsSubmitting(true);
    try {
      await new Promise((r) => setTimeout(r, 1800));
      const no = 'GP-2026-' + Math.floor(Math.random() * 9000 + 1000);
      setAppNo(no);
      setStep('success');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (step === 'success') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', padding: 32 }}>
        <View style={{
          width: 88,
          height: 88,
          borderRadius: 44,
          backgroundColor: colors.successBg,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 20,
        }}>
          <Ionicons name="checkmark-circle" size={50} color={colors.success} />
        </View>
        <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: colors.text, textAlign: 'center', marginBottom: 8 }}>
          Application Submitted!
        </Text>
        <Text style={{ fontSize: 14, fontFamily: fonts.regular, color: colors.textSecondary, textAlign: 'center', marginBottom: 24 }}>
          Your application number is
        </Text>
        <View style={{
          backgroundColor: colors.primaryMuted,
          borderRadius: radius.xl,
          padding: 16,
          marginBottom: 32,
          borderWidth: 1.5,
          borderColor: `${colors.primary}30`,
        }}>
          <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: colors.primary, textAlign: 'center' }}>
            {appNo}
          </Text>
        </View>
        <Text style={{ fontSize: 13, color: colors.textSecondary, textAlign: 'center', lineHeight: 20, marginBottom: 32 }}>
          Expected completion: {service.time}. You'll receive SMS updates on your registered mobile.
        </Text>
        <Button label="Back to Services" variant="primary" gradient size="lg" fullWidth onPress={() => router.back()} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient
        colors={service.gradient}
        style={{ padding: 20, paddingBottom: 20, flexDirection: 'row', alignItems: 'center', gap: 12 }}
      >
        <TouchableOpacity onPress={() => step === 'form' ? setStep('info') : router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
            {service.titleEn}
          </Text>
          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', fontFamily: fonts.regular }}>
            {service.title}
          </Text>
        </View>
        <View style={{
          backgroundColor: 'rgba(255,255,255,0.2)',
          borderRadius: 12,
          padding: 8,
        }}>
          <Ionicons name={service.icon as any} size={24} color="#fff" />
        </View>
      </LinearGradient>

      {step === 'info' ? (
        <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }} showsVerticalScrollIndicator={false}>
          {/* Overview */}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Card variant="elevated" style={{ flex: 1, alignItems: 'center', gap: 6 }}>
              <Ionicons name="cash-outline" size={22} color={service.color} />
              <Text style={{ fontSize: 16, fontFamily: 'Poppins_700Bold', color: colors.text }}>{service.fee}</Text>
              <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>Application Fee</Text>
            </Card>
            <Card variant="elevated" style={{ flex: 1, alignItems: 'center', gap: 6 }}>
              <Ionicons name="time-outline" size={22} color={service.color} />
              <Text style={{ fontSize: 13, fontFamily: 'Poppins_700Bold', color: colors.text }}>{service.time}</Text>
              <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>Processing Time</Text>
            </Card>
          </View>

          {/* Required Documents */}
          <Card variant="elevated" style={{ gap: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="document-attach" size={18} color={service.color} />
              <Text style={{ fontSize: 15, fontFamily: fonts.semiBold, color: colors.text }}>Required Documents</Text>
            </View>
            {service.docs.map((doc, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: `${service.color}18`, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 10, fontFamily: fonts.bold, color: service.color }}>{i + 1}</Text>
                </View>
                <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.text }}>{doc}</Text>
              </View>
            ))}
          </Card>

          {/* Process steps */}
          <Card variant="elevated" style={{ gap: 12 }}>
            <Text style={{ fontSize: 15, fontFamily: fonts.semiBold, color: colors.text }}>
              Application Process
            </Text>
            {['Fill the application form', 'Upload required documents', 'Submit & note application number', 'Track status in "My Applications"', 'Collect certificate from office'].map((step, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                <LinearGradient
                  colors={service.gradient}
                  style={{ width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Text style={{ fontSize: 10, fontFamily: fonts.bold, color: '#fff' }}>{i + 1}</Text>
                </LinearGradient>
                <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.textSecondary, flex: 1, lineHeight: 20 }}>{step}</Text>
              </View>
            ))}
          </Card>

          <Button
            label={`${t('services.applyNow')} →`}
            variant="primary"
            gradient
            size="xl"
            fullWidth
            onPress={() => setStep('form')}
          />
        </ScrollView>
      ) : (
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 48 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Controller control={control} name="fullName" render={({ field }) => (
              <Input label="Full Name / पूर्ण नाव" leftIcon="person-outline" value={field.value} onChangeText={field.onChange} error={errors.fullName?.message} required />
            )} />
            <Controller control={control} name="dob" render={({ field }) => (
              <Input label="Date of Birth" leftIcon="calendar-outline" placeholder="DD/MM/YYYY" value={field.value} onChangeText={field.onChange} />
            )} />
            <Controller control={control} name="fatherName" render={({ field }) => (
              <Input label="Father's Name" leftIcon="people-outline" value={field.value} onChangeText={field.onChange} />
            )} />
            <Controller control={control} name="village" render={({ field }) => (
              <Input label="Village / गाव" leftIcon="location-outline" value={field.value} onChangeText={field.onChange} />
            )} />
            <Controller control={control} name="mobile" render={({ field }) => (
              <Input label="Mobile Number" leftIcon="call-outline" keyboardType="phone-pad" maxLength={10} value={field.value} onChangeText={field.onChange} error={errors.mobile?.message} required />
            )} />
            <Controller control={control} name="remarks" render={({ field }) => (
              <Input label="Additional Remarks" multiline numberOfLines={3} style={{ height: 80 } as any} value={field.value} onChangeText={field.onChange} />
            )} />

            <View style={{ backgroundColor: colors.warningBg, borderRadius: radius.lg, padding: 12, flexDirection: 'row', gap: 8 }}>
              <Ionicons name="information-circle" size={16} color={colors.warning} />
              <Text style={{ fontSize: 12, color: colors.warning, fontFamily: fonts.regular, flex: 1, lineHeight: 18 }}>
                Ensure all details match your official documents. Incorrect info may delay processing.
              </Text>
            </View>

            <Button label={isSubmitting ? 'Submitting...' : t('common.submit')} variant="primary" gradient size="xl" fullWidth isLoading={isSubmitting} onPress={handleSubmit(onSubmit)} />
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}
