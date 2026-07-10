import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { OtpInput } from 'react-native-otp-entry';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@hooks/useTheme';
import { useAuthStore } from '@store/authStore';
import { Button } from '@components/ui/Button';
import { Card } from '@components/ui/Card';

const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 30;

export default function VerifyOtpScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius } = useTheme();
  const { mobile } = useLocalSearchParams<{ mobile: string }>();
  const { setUser, setTokens, hasCompletedProfile, user, setAuthenticated } = useAuthStore();

  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
  const [error, setError] = useState('');
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    startCountdown();
    return () => clearInterval(timerRef.current);
  }, []);

  const startCountdown = () => {
    setCountdown(RESEND_COOLDOWN);
    timerRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleVerify = async () => {
    if (otp.length < OTP_LENGTH) {
      setError(t('validation.invalidOtp'));
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      // Mock auth — replace with real API call
      await new Promise((r) => setTimeout(r, 1200));
      setTokens('mock-token-xxx', 'mock-refresh-xxx');

      // Returning = already completed profile OR has village data from any previous flow
      const isReturning = hasCompletedProfile || (user != null && !!user.village);

      if (isReturning) {
        setAuthenticated();   // restore isAuthenticated without re-doing profile setup
        router.replace('/(tabs)');
      } else {
        // First-time user — collect name + village
        router.replace({ pathname: '/(auth)/signup', params: { mobile: mobile ?? '' } });
      }
    } catch {
      setError(t('auth.invalidOtp'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    await new Promise((r) => setTimeout(r, 500));
    startCountdown();
  };

  const maskedMobile = mobile
    ? `+91 ${mobile.slice(0, 2)}****${mobile.slice(-4)}`
    : '';

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      {/* Header */}
      <LinearGradient
        colors={gradients.heroGreen as [string, string, string]}
        style={{
          height: 260,
          borderBottomLeftRadius: 40,
          borderBottomRightRadius: 40,
          padding: 32,
          paddingTop: 60,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            position: 'absolute',
            top: 56,
            left: 24,
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: 'rgba(255,255,255,0.15)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: 'rgba(255,255,255,0.2)',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <Ionicons name="lock-closed" size={36} color="#fff" />
        </View>

        <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: '#fff', marginBottom: 6 }}>
          {t('auth.otpTitle')}
        </Text>

        <Text style={{
          fontSize: 13,
          fontFamily: 'Poppins_400Regular',
          color: 'rgba(255,255,255,0.75)',
          textAlign: 'center',
        }}>
          {t('auth.otpSentTo', { number: maskedMobile })}
        </Text>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ padding: 24, paddingTop: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <Card variant="elevated" style={{ gap: 24, alignItems: 'center' }}>
          {/* OTP Boxes */}
          <OtpInput
            numberOfDigits={OTP_LENGTH}
            onTextChange={setOtp}
            onFilled={handleVerify}
            focusColor={colors.primary}
            theme={{
              containerStyle: { gap: 12 },
              inputsContainerStyle: { gap: 10 },
              pinCodeContainerStyle: {
                width: 50,
                height: 58,
                borderRadius: radius.lg,
                backgroundColor: colors.inputBg,
                borderWidth: 2,
                borderColor: colors.inputBorder,
              },
              focusedPinCodeContainerStyle: {
                borderColor: colors.inputFocus,
                backgroundColor: colors.primaryMuted,
              },
              pinCodeTextStyle: {
                fontSize: 22,
                fontFamily: 'Poppins_700Bold',
                color: colors.text,
              },
            }}
          />

          {error !== '' && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Ionicons name="alert-circle" size={16} color={colors.error} />
              <Text style={{ fontSize: 13, color: colors.error, fontFamily: fonts.regular }}>
                {error}
              </Text>
            </View>
          )}

          <Button
            label={t('auth.verifyOtp')}
            variant="primary"
            gradient
            size="lg"
            fullWidth
            isLoading={isLoading}
            onPress={handleVerify}
          />

          {/* Resend */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.textSecondary }}>
              {t('auth.resendOtp')}?
            </Text>
            {countdown > 0 ? (
              <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.textTertiary }}>
                {t('auth.resendIn', { seconds: countdown })}
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.primary }}>
                  {t('auth.resendOtp')}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </Card>

        {/* Security note */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            marginTop: 24,
            backgroundColor: colors.successBg,
            borderRadius: radius.lg,
            padding: 12,
          }}
        >
          <Ionicons name="shield-checkmark" size={18} color={colors.success} />
          <Text style={{ fontSize: 12, fontFamily: fonts.regular, color: colors.success, flex: 1, lineHeight: 18 }}>
            Never share your OTP with anyone. Government officials will never ask for your OTP.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
