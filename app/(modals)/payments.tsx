import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Dimensions,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';
import Animated, {
  FadeInDown,
  FadeIn,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSpring,
  withSequence,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@hooks/useTheme';
import { Badge } from '@components/ui/Badge';
import { Card } from '@components/ui/Card';
import { Button } from '@components/ui/Button';

const { width: SW } = Dimensions.get('window');

/* ─── Mock data ─────────────────────────────────────────────── */
const PENDING_DUES = [
  {
    id: 'due1',
    description: 'मालमत्ता कर २०२५-२०२६',
    amount: 1840,
    dueDate: '३१ मे २०२६',
    isOverdue: false,
    color: '#f59e0b',
    icon: 'home' as const,
  },
  {
    id: 'due2',
    description: 'पाणीपट्टी Q1 २०२६',
    amount: 1000,
    dueDate: '३० जून २०२६',
    isOverdue: false,
    color: '#3b82f6',
    icon: 'water' as const,
  },
  {
    id: 'due3',
    description: 'स्वच्छता कर Q1 २०२६',
    amount: 350,
    dueDate: '१५ जून २०२६',
    isOverdue: false,
    color: '#10b981',
    icon: 'trash' as const,
  },
];

const PAYMENT_HISTORY = [
  { id: 'ph1', description: 'मालमत्ता कर २०२४-२०२५', amount: 1800, date: '15 Mar 2025', receiptNo: 'RCP-20250315-001', status: 'paid' },
  { id: 'ph2', description: 'पाणीपट्टी Q4 २०२५', amount: 950, date: '28 Dec 2024', receiptNo: 'RCP-20241228-042', status: 'paid' },
  { id: 'ph3', description: 'स्वच्छता कर Q3 २०२५', amount: 320, date: '10 Oct 2024', receiptNo: 'RCP-20241010-018', status: 'paid' },
];

const UPI_APPS = [
  { id: 'gpay',   label: 'Google Pay',  icon: '💳', color: '#4285F4' },
  { id: 'phonepe', label: 'PhonePe',   icon: '💜', color: '#5f259f' },
  { id: 'paytm',  label: 'Paytm',      icon: '🔵', color: '#002970' },
  { id: 'bhim',   label: 'BHIM',       icon: '🟢', color: '#007935' },
];

/* ─── Payment Success Modal ──────────────────────────────────── */
interface SuccessModalProps {
  visible: boolean;
  amount: number;
  description: string;
  method: string;
  onClose: () => void;
}

function PaymentSuccessModal({ visible, amount, description, method, onClose }: SuccessModalProps) {
  const { colors, fonts, radius, shadow } = useTheme();

  const checkScale  = useSharedValue(0);
  const checkOpacity = useSharedValue(0);
  const ripple1     = useSharedValue(0.2);
  const ripple2     = useSharedValue(0.2);
  const confettiOp  = useSharedValue(0);
  const textSlide   = useSharedValue(30);
  const textOp      = useSharedValue(0);
  const cardSlide   = useSharedValue(40);
  const cardOp      = useSharedValue(0);
  const btnOp       = useSharedValue(0);

  React.useEffect(() => {
    if (!visible) return;
    // Reset
    checkScale.value = 0; checkOpacity.value = 0;
    ripple1.value = 0.2; ripple2.value = 0.2;
    textSlide.value = 30; textOp.value = 0;
    cardSlide.value = 40; cardOp.value = 0;
    btnOp.value = 0; confettiOp.value = 0;

    // Sequence
    setTimeout(() => {
      checkOpacity.value = withTiming(1, { duration: 200 });
      checkScale.value = withSpring(1, { damping: 8, stiffness: 200 });
    }, 100);
    setTimeout(() => {
      ripple1.value = withTiming(1.8, { duration: 800, easing: Easing.out(Easing.quad) });
      ripple2.value = withSequence(
        withTiming(0.2, { duration: 0 }),
        withTiming(1.8, { duration: 800, easing: Easing.out(Easing.quad) }),
      );
      confettiOp.value = withTiming(1, { duration: 400 });
    }, 350);
    setTimeout(() => {
      textOp.value = withTiming(1, { duration: 350 });
      textSlide.value = withSpring(0, { damping: 14 });
    }, 600);
    setTimeout(() => {
      cardOp.value = withTiming(1, { duration: 350 });
      cardSlide.value = withSpring(0, { damping: 14 });
    }, 800);
    setTimeout(() => {
      btnOp.value = withTiming(1, { duration: 300 });
    }, 1100);
  }, [visible]);

  const checkStyle  = useAnimatedStyle(() => ({ transform: [{ scale: checkScale.value }], opacity: checkOpacity.value }));
  const ripple1S    = useAnimatedStyle(() => ({ transform: [{ scale: ripple1.value }], opacity: interpolate(ripple1.value, [0.2, 1.8], [0.5, 0]) }));
  const ripple2S    = useAnimatedStyle(() => ({ transform: [{ scale: ripple2.value }], opacity: interpolate(ripple2.value, [0.2, 1.8], [0.4, 0]) }));
  const textStyle   = useAnimatedStyle(() => ({ opacity: textOp.value, transform: [{ translateY: textSlide.value }] }));
  const cardStyle   = useAnimatedStyle(() => ({ opacity: cardOp.value, transform: [{ translateY: cardSlide.value }] }));
  const btnStyle    = useAnimatedStyle(() => ({ opacity: btnOp.value }));

  const receiptNo = `RCP-${Date.now().toString().slice(-8)}`;
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  if (!visible) return null;

  return (
    <Modal visible={visible} transparent animationType="fade" statusBarTranslucent>
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', justifyContent: 'flex-end' }}>
        <View style={{
          backgroundColor: colors.surface,
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          paddingBottom: 40,
          paddingTop: 0,
          maxHeight: '92%',
        }}>
          {/* Green header strip */}
          <LinearGradient
            colors={['#0a4a2e', '#16a34a', '#22c55e']}
            style={{
              borderTopLeftRadius: 32,
              borderTopRightRadius: 32,
              paddingTop: 36,
              paddingBottom: 40,
              alignItems: 'center',
              gap: 0,
            }}
          >
            {/* Confetti particles */}
            {[...Array(12)].map((_, i) => (
              <View
                key={i}
                style={{
                  position: 'absolute',
                  width: 6 + (i % 3) * 3,
                  height: 6 + (i % 3) * 3,
                  borderRadius: 2,
                  backgroundColor: ['#fbbf24', '#34d399', '#f9a8d4', '#60a5fa', '#fff'][i % 5],
                  left: 40 + ((i * 67) % (SW - 80)),
                  top: 6 + ((i * 29) % 30),
                  opacity: 0.8,
                  transform: [{ rotate: `${i * 30}deg` }],
                }}
              />
            ))}

            {/* Ripple rings + check */}
            <View style={{ width: 96, height: 96, alignItems: 'center', justifyContent: 'center' }}>
              <Animated.View style={[ripple1S, {
                position: 'absolute',
                width: 96, height: 96, borderRadius: 48,
                borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)',
              }]} />
              <Animated.View style={[ripple2S, {
                position: 'absolute',
                width: 96, height: 96, borderRadius: 48,
                borderWidth: 2, borderColor: 'rgba(255,255,255,0.25)',
              }]} />
              <Animated.View style={[checkStyle, {
                width: 80, height: 80, borderRadius: 40,
                backgroundColor: 'rgba(255,255,255,0.2)',
                borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)',
                alignItems: 'center', justifyContent: 'center',
              }]}>
                <Ionicons name="checkmark" size={42} color="#fff" />
              </Animated.View>
            </View>

            <Animated.View style={[textStyle, { alignItems: 'center', marginTop: 14, gap: 4 }]}>
              <Text style={{
                fontSize: 22, fontFamily: 'Poppins_700Bold', color: '#fff',
              }}>
                Payment Successful!
              </Text>
              <Text style={{
                fontSize: 34, fontFamily: 'Poppins_800ExtraBold', color: '#fff',
                letterSpacing: -0.5,
              }}>
                ₹{amount.toLocaleString('en-IN')}
              </Text>
            </Animated.View>
          </LinearGradient>

          <ScrollView
            contentContainerStyle={{ padding: 24, gap: 16 }}
            showsVerticalScrollIndicator={false}
          >
            {/* Receipt card */}
            <Animated.View style={cardStyle}>
              <View style={{
                backgroundColor: colors.card,
                borderRadius: 20,
                padding: 20,
                borderWidth: 1,
                borderColor: colors.border,
                gap: 0,
                ...shadow.sm,
              }}>
                <Text style={{
                  fontSize: 13, fontFamily: 'Poppins_600SemiBold',
                  color: colors.textSecondary, marginBottom: 14,
                  letterSpacing: 0.5, textTransform: 'uppercase',
                }}>
                  Transaction Details
                </Text>

                {[
                  { label: 'Description', value: description },
                  { label: 'Payment Method', value: method },
                  { label: 'Receipt No.', value: receiptNo },
                  { label: 'Date', value: dateStr },
                  { label: 'Time', value: timeStr },
                  { label: 'Status', value: '✅ Paid' },
                ].map((row, i, arr) => (
                  <View key={row.label}>
                    <View style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      paddingVertical: 11,
                    }}>
                      <Text style={{ fontSize: 13, color: colors.textSecondary, fontFamily: fonts.regular }}>
                        {row.label}
                      </Text>
                      <Text style={{
                        fontSize: 13,
                        fontFamily: row.label === 'Status' ? fonts.semiBold : fonts.medium,
                        color: row.label === 'Status' ? colors.success : colors.text,
                        maxWidth: SW * 0.5,
                        textAlign: 'right',
                      }}>
                        {row.value}
                      </Text>
                    </View>
                    {i < arr.length - 1 && (
                      <View style={{ height: 1, backgroundColor: colors.divider }} />
                    )}
                  </View>
                ))}

                {/* Dashed separator */}
                <View style={{
                  borderTopWidth: 1,
                  borderStyle: 'dashed',
                  borderColor: colors.border,
                  marginTop: 8,
                  marginBottom: 12,
                }} />

                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontSize: 15, fontFamily: 'Poppins_600SemiBold', color: colors.text }}>
                    Total Paid
                  </Text>
                  <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: colors.success }}>
                    ₹{amount.toLocaleString('en-IN')}
                  </Text>
                </View>
              </View>
            </Animated.View>

            {/* Actions */}
            <Animated.View style={[btnStyle, { gap: 10 }]}>
              <TouchableOpacity
                style={{
                  flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
                  gap: 8, borderRadius: 14, borderWidth: 1.5,
                  borderColor: colors.primary, paddingVertical: 13,
                }}
              >
                <Ionicons name="download-outline" size={18} color={colors.primary} />
                <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.primary }}>
                  Download Receipt
                </Text>
              </TouchableOpacity>

              <Button
                label="Done"
                variant="primary"
                gradient
                size="lg"
                fullWidth
                onPress={onClose}
              />
            </Animated.View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

/* ─── Processing Modal ───────────────────────────────────────── */
function ProcessingModal({ visible }: { visible: boolean }) {
  const { colors, fonts } = useTheme();
  const spin = useSharedValue(0);
  const pulse = useSharedValue(1);

  React.useEffect(() => {
    if (!visible) return;
    spin.value = withRepeat(withTiming(1, { duration: 900, easing: Easing.linear }), -1, false);
    pulse.value = withRepeat(
      withSequence(withTiming(1.08, { duration: 600 }), withTiming(1, { duration: 600 })),
      -1, true,
    );
  }, [visible]);

  const spinStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));
  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  if (!visible) return null;
  return (
    <Modal visible transparent animationType="fade" statusBarTranslucent>
      <View style={{
        flex: 1, backgroundColor: 'rgba(0,0,0,0.6)',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <View style={{
          backgroundColor: colors.surface,
          borderRadius: 28, padding: 36,
          alignItems: 'center', gap: 18,
          minWidth: 220,
        }}>
          <Animated.View style={pulseStyle}>
            <View style={{
              width: 72, height: 72, borderRadius: 36,
              backgroundColor: colors.primaryMuted,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Animated.View style={spinStyle}>
                <Ionicons name="sync" size={34} color={colors.primary} />
              </Animated.View>
            </View>
          </Animated.View>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 17, fontFamily: 'Poppins_600SemiBold', color: colors.text }}>
              Processing Payment
            </Text>
            <Text style={{ fontSize: 13, color: colors.textSecondary, fontFamily: fonts.regular, textAlign: 'center' }}>
              Please wait, do not close the app…
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

/* ─── UPI Input Sheet ────────────────────────────────────────── */
interface UpiSheetProps {
  visible: boolean;
  amount: number;
  description: string;
  onSuccess: (method: string) => void;
  onClose: () => void;
}

function UpiPaySheet({ visible, amount, description, onSuccess, onClose }: UpiSheetProps) {
  const { colors, fonts, radius } = useTheme();
  const [upiId, setUpiId] = useState('');
  const [selectedApp, setSelectedApp] = useState('');
  const [processing, setProcessing] = useState(false);

  if (!visible) return null;

  const handlePay = () => {
    const method = selectedApp
      ? UPI_APPS.find(a => a.id === selectedApp)?.label ?? 'UPI'
      : upiId
        ? `UPI (${upiId})`
        : 'UPI';
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onSuccess(method);
    }, 2200);
  };

  return (
    <>
      <ProcessingModal visible={processing} />
      <Modal visible={visible} transparent animationType="slide" statusBarTranslucent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <View style={{
            backgroundColor: colors.surface,
            borderTopLeftRadius: 28, borderTopRightRadius: 28,
            padding: 24, gap: 18, paddingBottom: 36,
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontFamily: 'Poppins_700Bold', color: colors.text }}>
                Pay via UPI
              </Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close-circle" size={26} color={colors.textTertiary} />
              </TouchableOpacity>
            </View>

            <View style={{
              backgroundColor: colors.primaryMuted, borderRadius: 14,
              padding: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <Text style={{ fontSize: 13, color: colors.textSecondary, fontFamily: fonts.regular, flex: 1 }}>
                {description}
              </Text>
              <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: colors.primary }}>
                ₹{amount.toLocaleString('en-IN')}
              </Text>
            </View>

            {/* UPI Apps */}
            <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.textSecondary }}>
              Choose App
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {UPI_APPS.map(app => (
                <TouchableOpacity
                  key={app.id}
                  onPress={() => setSelectedApp(selectedApp === app.id ? '' : app.id)}
                  style={{
                    flex: 1, alignItems: 'center', gap: 6,
                    paddingVertical: 12, borderRadius: 14,
                    borderWidth: 1.5,
                    borderColor: selectedApp === app.id ? colors.primary : colors.border,
                    backgroundColor: selectedApp === app.id ? colors.primaryMuted : colors.card,
                  }}
                >
                  <Text style={{ fontSize: 22 }}>{app.icon}</Text>
                  <Text style={{ fontSize: 9, fontFamily: fonts.medium, color: colors.textSecondary }}>
                    {app.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.textSecondary }}>
              Or enter UPI ID
            </Text>
            <View style={{
              flexDirection: 'row', alignItems: 'center', gap: 10,
              backgroundColor: colors.inputBg, borderRadius: 12,
              borderWidth: 1, borderColor: colors.border,
              paddingHorizontal: 14, height: 48,
            }}>
              <Ionicons name="at" size={18} color={colors.textTertiary} />
              <TextInput
                value={upiId}
                onChangeText={setUpiId}
                placeholder="yourname@upi"
                placeholderTextColor={colors.placeholder}
                style={{ flex: 1, fontSize: 14, fontFamily: fonts.regular, color: colors.text }}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <Button
              label={`Pay ₹${amount.toLocaleString('en-IN')}`}
              variant="primary"
              gradient
              size="lg"
              fullWidth
              disabled={!selectedApp && !upiId}
              leftIcon={<Ionicons name="shield-checkmark" size={18} color="#fff" />}
              onPress={handlePay}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ─── Card Payment Sheet ─────────────────────────────────────── */
interface CardSheetProps {
  visible: boolean;
  amount: number;
  description: string;
  onSuccess: (method: string) => void;
  onClose: () => void;
}

function CardPaySheet({ visible, amount, description, onSuccess, onClose }: CardSheetProps) {
  const { colors, fonts } = useTheme();
  const [cardNo, setCardNo] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [processing, setProcessing] = useState(false);

  if (!visible) return null;

  const formatCard = (t: string) => t.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExp  = (t: string) => {
    const d = t.replace(/\D/g, '').slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  };

  const isValid = cardNo.replace(/\s/g, '').length === 16 && expiry.length === 5 && cvv.length >= 3;

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => { setProcessing(false); onSuccess('Debit/Credit Card'); }, 2500);
  };

  return (
    <>
      <ProcessingModal visible={processing} />
      <Modal visible={visible} transparent animationType="slide" statusBarTranslucent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' }}>
          <ScrollView keyboardShouldPersistTaps="handled">
            <View style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: 28, borderTopRightRadius: 28,
              padding: 24, gap: 16, paddingBottom: 40,
              marginTop: 80,
            }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ fontSize: 18, fontFamily: 'Poppins_700Bold', color: colors.text }}>
                  Card Payment
                </Text>
                <TouchableOpacity onPress={onClose}>
                  <Ionicons name="close-circle" size={26} color={colors.textTertiary} />
                </TouchableOpacity>
              </View>

              <View style={{
                backgroundColor: colors.primaryMuted, borderRadius: 14, padding: 14,
                flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <Text style={{ fontSize: 13, color: colors.textSecondary, fontFamily: fonts.regular, flex: 1 }}>
                  {description}
                </Text>
                <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: colors.primary }}>
                  ₹{amount.toLocaleString('en-IN')}
                </Text>
              </View>

              {/* Card preview */}
              <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']}
                style={{ borderRadius: 20, padding: 20, gap: 14 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', fontFamily: fonts.medium }}>DEBIT / CREDIT</Text>
                  <Ionicons name="card" size={28} color="rgba(255,255,255,0.8)" />
                </View>
                <Text style={{ fontSize: 18, fontFamily: 'Poppins_600SemiBold', color: '#fff', letterSpacing: 3 }}>
                  {cardNo || '•••• •••• •••• ••••'}
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontFamily: fonts.regular }}>
                    {name || 'CARDHOLDER NAME'}
                  </Text>
                  <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontFamily: fonts.regular }}>
                    {expiry || 'MM/YY'}
                  </Text>
                </View>
              </LinearGradient>

              {/* Inputs */}
              {[
                { label: 'Cardholder Name', value: name, onChg: setName, placeholder: 'Full name on card', kb: 'default' as const },
              ].map(f => (
                <View key={f.label} style={{ gap: 6 }}>
                  <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.textSecondary }}>{f.label}</Text>
                  <View style={{
                    flexDirection: 'row', alignItems: 'center', gap: 10,
                    backgroundColor: colors.inputBg, borderRadius: 12,
                    borderWidth: 1, borderColor: colors.border,
                    paddingHorizontal: 14, height: 48,
                  }}>
                    <TextInput
                      value={f.value}
                      onChangeText={f.onChg}
                      placeholder={f.placeholder}
                      placeholderTextColor={colors.placeholder}
                      keyboardType={f.kb}
                      autoCapitalize="characters"
                      style={{ flex: 1, fontSize: 14, fontFamily: fonts.regular, color: colors.text }}
                    />
                  </View>
                </View>
              ))}

              <View style={{ gap: 6 }}>
                <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.textSecondary }}>Card Number</Text>
                <View style={{
                  flexDirection: 'row', alignItems: 'center', gap: 10,
                  backgroundColor: colors.inputBg, borderRadius: 12,
                  borderWidth: 1, borderColor: colors.border,
                  paddingHorizontal: 14, height: 48,
                }}>
                  <Ionicons name="card-outline" size={18} color={colors.textTertiary} />
                  <TextInput
                    value={cardNo}
                    onChangeText={t => setCardNo(formatCard(t))}
                    placeholder="0000 0000 0000 0000"
                    placeholderTextColor={colors.placeholder}
                    keyboardType="number-pad"
                    maxLength={19}
                    style={{ flex: 1, fontSize: 14, fontFamily: fonts.regular, color: colors.text, letterSpacing: 2 }}
                  />
                </View>
              </View>

              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.textSecondary }}>Expiry</Text>
                  <View style={{
                    backgroundColor: colors.inputBg, borderRadius: 12,
                    borderWidth: 1, borderColor: colors.border,
                    paddingHorizontal: 14, height: 48, justifyContent: 'center',
                  }}>
                    <TextInput
                      value={expiry}
                      onChangeText={t => setExpiry(formatExp(t))}
                      placeholder="MM/YY"
                      placeholderTextColor={colors.placeholder}
                      keyboardType="number-pad"
                      maxLength={5}
                      style={{ fontSize: 14, fontFamily: fonts.regular, color: colors.text }}
                    />
                  </View>
                </View>
                <View style={{ flex: 1, gap: 6 }}>
                  <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.textSecondary }}>CVV</Text>
                  <View style={{
                    backgroundColor: colors.inputBg, borderRadius: 12,
                    borderWidth: 1, borderColor: colors.border,
                    paddingHorizontal: 14, height: 48, justifyContent: 'center',
                  }}>
                    <TextInput
                      value={cvv}
                      onChangeText={t => setCvv(t.replace(/\D/g, '').slice(0, 4))}
                      placeholder="•••"
                      placeholderTextColor={colors.placeholder}
                      keyboardType="number-pad"
                      secureTextEntry
                      maxLength={4}
                      style={{ fontSize: 14, fontFamily: fonts.regular, color: colors.text }}
                    />
                  </View>
                </View>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, opacity: 0.6 }}>
                <Ionicons name="lock-closed" size={12} color={colors.success} />
                <Text style={{ fontSize: 11, fontFamily: fonts.regular, color: colors.textSecondary }}>
                  256-bit SSL encrypted · PCI DSS compliant
                </Text>
              </View>

              <Button
                label={`Pay ₹${amount.toLocaleString('en-IN')}`}
                variant="primary"
                gradient
                size="lg"
                fullWidth
                disabled={!isValid}
                leftIcon={<Ionicons name="lock-closed" size={18} color="#fff" />}
                onPress={handlePay}
              />
            </View>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

/* ─── Main Payments Screen ───────────────────────────────────── */
export default function PaymentsScreen() {
  const { t } = useTranslation();
  const { colors, fonts, radius, shadow, isDark } = useTheme();
  const [activeTab, setActiveTab]   = useState<'dues' | 'history' | 'qr'>('dues');
  const [selectedDue, setSelectedDue] = useState<string | null>(null);

  // Payment flow state
  const [upiSheet, setUpiSheet]       = useState<{ amount: number; desc: string } | null>(null);
  const [cardSheet, setCardSheet]     = useState<{ amount: number; desc: string } | null>(null);
  const [processing, setProcessing]   = useState(false);
  const [successData, setSuccessData] = useState<{
    amount: number; description: string; method: string;
  } | null>(null);

  const [paidIds, setPaidIds] = useState<string[]>([]);

  const totalDue = PENDING_DUES
    .filter(d => !paidIds.includes(d.id))
    .reduce((s, d) => s + d.amount, 0);

  const openSuccess = (amount: number, description: string, method: string, paidId?: string) => {
    if (paidId) setPaidIds(prev => [...prev, paidId]);
    setSuccessData({ amount, description, method });
  };

  const payAll = () => {
    const unpaid = PENDING_DUES.filter(d => !paidIds.includes(d.id));
    if (!unpaid.length) return;
    setUpiSheet({ amount: totalDue, desc: 'All pending dues' });
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient
        colors={['#d97706', '#f59e0b']}
        style={{
          paddingTop: Platform.OS === 'ios' ? 56 : 48,
          paddingBottom: 24,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
        }}
      >
        <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 12 }}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <View>
            <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
              {t('payments.title')}
            </Text>
            <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontFamily: fonts.regular }}>
              {t('payments.totalDue')}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 28, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
              ₹{totalDue.toLocaleString('en-IN')}
            </Text>
            {paidIds.length > 0 && (
              <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontFamily: fonts.regular }}>
                {paidIds.length} paid ✓
              </Text>
            )}
          </View>
        </View>

        {/* Tabs */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: 'rgba(0,0,0,0.15)',
          borderRadius: radius.xl,
          padding: 4,
          marginTop: 16,
          gap: 4,
        }}>
          {[
            { id: 'dues',    label: t('payments.pending') },
            { id: 'history', label: t('payments.history') },
            { id: 'qr',      label: t('payments.scanQr') },
          ].map(tab => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id as any)}
              style={{
                flex: 1, paddingVertical: 8, borderRadius: radius.lg,
                backgroundColor: activeTab === tab.id ? '#fff' : 'transparent',
                alignItems: 'center',
              }}
            >
              <Text style={{
                fontSize: 12,
                fontFamily: fonts.semiBold,
                color: activeTab === tab.id ? '#d97706' : 'rgba(255,255,255,0.8)',
              }}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 16 }}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'dues' && (
          <>
            {PENDING_DUES.map((due, idx) => {
              const isPaid = paidIds.includes(due.id);
              return (
                <Animated.View key={due.id} entering={FadeInDown.delay(idx * 80).springify()}>
                  <Card
                    variant="elevated"
                    onPress={() => !isPaid && setSelectedDue(selectedDue === due.id ? null : due.id)}
                  >
                    <View style={{ gap: 14 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                        <LinearGradient
                          colors={isPaid ? ['#dcfce780', '#dcfce740'] : [`${due.color}30`, `${due.color}18`]}
                          style={{ width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }}
                        >
                          <Ionicons
                            name={isPaid ? 'checkmark-circle' : due.icon}
                            size={24}
                            color={isPaid ? '#16a34a' : due.color}
                          />
                        </LinearGradient>

                        <View style={{ flex: 1 }}>
                          <Text style={{
                            fontSize: 14, fontFamily: fonts.semiBold, color: colors.text,
                            textDecorationLine: isPaid ? 'line-through' : 'none',
                            opacity: isPaid ? 0.5 : 1,
                          }}>
                            {due.description}
                          </Text>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 }}>
                            <Ionicons name="calendar-outline" size={11} color={colors.textTertiary} />
                            <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                              {isPaid ? 'Paid ✓' : `Due: ${due.dueDate}`}
                            </Text>
                          </View>
                        </View>

                        <View style={{ alignItems: 'flex-end' }}>
                          <Text style={{
                            fontSize: 20, fontFamily: 'Poppins_700Bold',
                            color: isPaid ? colors.success : due.color,
                            opacity: isPaid ? 0.6 : 1,
                          }}>
                            ₹{due.amount.toLocaleString('en-IN')}
                          </Text>
                          <Badge
                            label={isPaid ? 'Paid' : due.isOverdue ? 'Overdue' : 'Pending'}
                            variant={isPaid ? 'success' : due.isOverdue ? 'error' : 'warning'}
                            size="sm"
                          />
                        </View>
                      </View>

                      {selectedDue === due.id && !isPaid && (
                        <Animated.View entering={FadeIn} style={{ gap: 10 }}>
                          <View style={{ height: 1, backgroundColor: colors.divider }} />
                          {/* Pay method row */}
                          <View style={{ flexDirection: 'row', gap: 8 }}>
                            <TouchableOpacity
                              onPress={() => {
                                setSelectedDue(null);
                                setUpiSheet({ amount: due.amount, desc: due.description });
                              }}
                              style={{
                                flex: 1, flexDirection: 'row', alignItems: 'center',
                                justifyContent: 'center', gap: 6,
                                backgroundColor: colors.primary, borderRadius: 12,
                                paddingVertical: 11,
                              }}
                            >
                              <Ionicons name="phone-portrait-outline" size={16} color="#fff" />
                              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: '#fff' }}>UPI Pay</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                              onPress={() => {
                                setSelectedDue(null);
                                setCardSheet({ amount: due.amount, desc: due.description });
                              }}
                              style={{
                                flex: 1, flexDirection: 'row', alignItems: 'center',
                                justifyContent: 'center', gap: 6,
                                borderRadius: 12, borderWidth: 1.5,
                                borderColor: colors.primary, paddingVertical: 11,
                              }}
                            >
                              <Ionicons name="card-outline" size={16} color={colors.primary} />
                              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.primary }}>Card</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                              onPress={() => {
                                setSelectedDue(null);
                                setActiveTab('qr');
                              }}
                              style={{
                                flex: 1, flexDirection: 'row', alignItems: 'center',
                                justifyContent: 'center', gap: 6,
                                borderRadius: 12, borderWidth: 1.5,
                                borderColor: colors.border, paddingVertical: 11,
                              }}
                            >
                              <Ionicons name="qr-code-outline" size={16} color={colors.textSecondary} />
                              <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.textSecondary }}>QR</Text>
                            </TouchableOpacity>
                          </View>
                        </Animated.View>
                      )}
                    </View>
                  </Card>
                </Animated.View>
              );
            })}

            {totalDue > 0 ? (
              <Button
                label={`Pay All  ₹${totalDue.toLocaleString('en-IN')}`}
                variant="saffron"
                gradient
                size="xl"
                fullWidth
                leftIcon={<Ionicons name="card" size={22} color="#fff" />}
                onPress={payAll}
              />
            ) : (
              <Animated.View entering={FadeIn} style={{
                alignItems: 'center', gap: 10, paddingVertical: 20,
              }}>
                <Ionicons name="checkmark-circle" size={56} color={colors.success} />
                <Text style={{ fontSize: 18, fontFamily: 'Poppins_700Bold', color: colors.text }}>
                  All dues cleared!
                </Text>
                <Text style={{ fontSize: 13, color: colors.textSecondary, fontFamily: fonts.regular }}>
                  No pending payments remaining.
                </Text>
              </Animated.View>
            )}
          </>
        )}

        {activeTab === 'history' && (
          <View style={{ gap: 12 }}>
            {/* Newly paid items appear at top */}
            {paidIds.map((id, idx) => {
              const due = PENDING_DUES.find(d => d.id === id);
              if (!due) return null;
              return (
                <Animated.View key={`paid-${id}`} entering={FadeInDown.delay(idx * 60).springify()}>
                  <Card variant="elevated">
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                      <View style={{
                        width: 44, height: 44, borderRadius: 14,
                        backgroundColor: colors.successBg,
                        alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Ionicons name="checkmark-circle" size={22} color={colors.success} />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text }}>
                          {due.description}
                        </Text>
                        <Text style={{ fontSize: 11, color: colors.success, fontFamily: fonts.medium }}>
                          Just paid · New
                        </Text>
                      </View>
                      <Text style={{ fontSize: 16, fontFamily: 'Poppins_700Bold', color: colors.success }}>
                        ₹{due.amount.toLocaleString('en-IN')}
                      </Text>
                    </View>
                  </Card>
                </Animated.View>
              );
            })}

            {PAYMENT_HISTORY.map((payment, idx) => (
              <Animated.View key={payment.id} entering={FadeInDown.delay(idx * 60).springify()}>
                <Card variant="elevated">
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                    <View style={{
                      width: 44, height: 44, borderRadius: 14,
                      backgroundColor: colors.successBg,
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Ionicons name="checkmark-circle" size={22} color={colors.success} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text }}>
                        {payment.description}
                      </Text>
                      <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                        {payment.receiptNo}
                      </Text>
                      <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                        {payment.date}
                      </Text>
                    </View>
                    <View style={{ alignItems: 'flex-end', gap: 6 }}>
                      <Text style={{ fontSize: 16, fontFamily: 'Poppins_700Bold', color: colors.success }}>
                        ₹{payment.amount.toLocaleString('en-IN')}
                      </Text>
                      <TouchableOpacity style={{
                        flexDirection: 'row', alignItems: 'center', gap: 3,
                        backgroundColor: colors.primaryMuted, borderRadius: 8,
                        paddingHorizontal: 8, paddingVertical: 4,
                      }}>
                        <Ionicons name="download-outline" size={12} color={colors.primary} />
                        <Text style={{ fontSize: 10, color: colors.primary, fontFamily: fonts.medium }}>
                          Receipt
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card>
              </Animated.View>
            ))}
          </View>
        )}

        {activeTab === 'qr' && (
          <Animated.View entering={FadeInDown.springify()}>
            <Card variant="elevated" style={{ alignItems: 'center', gap: 20 }}>
              <Text style={{ fontSize: 16, fontFamily: fonts.semiBold, color: colors.text }}>
                Scan & Pay
              </Text>
              <View style={{
                backgroundColor: '#fff', padding: 16,
                borderRadius: 20, ...shadow.md,
              }}>
                <QRCode
                  value="upi://pay?pa=grampanchayat@upi&pn=GramPanchayat&am=0&cu=INR"
                  size={180}
                  backgroundColor="#fff"
                />
              </View>
              <View style={{ alignItems: 'center', gap: 4 }}>
                <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.textSecondary }}>
                  UPI ID: grampanchayat@upi
                </Text>
                <Text style={{ fontSize: 12, color: colors.textTertiary, fontFamily: fonts.regular }}>
                  ग्रामपंचायत आंबोली
                </Text>
              </View>

              {/* Simulate scan paid */}
              <Button
                label="Simulate QR Payment ₹2,840"
                variant="primary"
                gradient
                size="md"
                fullWidth
                leftIcon={<Ionicons name="qr-code" size={16} color="#fff" />}
                onPress={() => openSuccess(2840, 'QR Code Payment', 'UPI (QR Scan)')}
              />

              <View style={{
                backgroundColor: colors.warningBg, borderRadius: 12, padding: 12,
                flexDirection: 'row', gap: 8, alignItems: 'flex-start',
              }}>
                <Ionicons name="information-circle" size={16} color={colors.warning} />
                <Text style={{ fontSize: 12, color: colors.warning, fontFamily: fonts.regular, flex: 1, lineHeight: 18 }}>
                  Only pay through official Gram Panchayat UPI ID. Never share your payment PIN.
                </Text>
              </View>
            </Card>
          </Animated.View>
        )}
      </ScrollView>

      {/* ── Sheets & Modals ── */}
      {upiSheet && (
        <UpiPaySheet
          visible
          amount={upiSheet.amount}
          description={upiSheet.desc}
          onClose={() => setUpiSheet(null)}
          onSuccess={(method) => {
            const paidId = PENDING_DUES.find(d => d.description === upiSheet.desc)?.id;
            setUpiSheet(null);
            openSuccess(upiSheet.amount, upiSheet.desc, method, paidId);
          }}
        />
      )}
      {cardSheet && (
        <CardPaySheet
          visible
          amount={cardSheet.amount}
          description={cardSheet.desc}
          onClose={() => setCardSheet(null)}
          onSuccess={(method) => {
            const paidId = PENDING_DUES.find(d => d.description === cardSheet.desc)?.id;
            setCardSheet(null);
            openSuccess(cardSheet.amount, cardSheet.desc, method, paidId);
          }}
        />
      )}
      {successData && (
        <PaymentSuccessModal
          visible
          amount={successData.amount}
          description={successData.description}
          method={successData.method}
          onClose={() => {
            setSuccessData(null);
            setActiveTab('history');
          }}
        />
      )}
    </View>
  );
}
