import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { useAuthStore } from '@store/authStore';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  isTyping?: boolean;
}

const SUGGESTED_QUESTIONS_KEYS = [
  'aiAssistant.q1',
  'aiAssistant.q2',
  'aiAssistant.q3',
  'aiAssistant.q4',
  'aiAssistant.q5',
];

const MOCK_ANSWERS: Record<string, string> = {
  default: 'मला तुमची मदत करण्यात आनंद होईल. कृपया अधिक तपशील द्या किंवा सेवा विभागात जा.',
};

function TypingIndicator() {
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);
  const { colors } = useTheme();

  useEffect(() => {
    dot1.value = withRepeat(withTiming(-6, { duration: 400 }), -1, true);
    setTimeout(() => { dot2.value = withRepeat(withTiming(-6, { duration: 400 }), -1, true); }, 130);
    setTimeout(() => { dot3.value = withRepeat(withTiming(-6, { duration: 400 }), -1, true); }, 260);
  }, []);

  const d1Style = useAnimatedStyle(() => ({ transform: [{ translateY: dot1.value }] }));
  const d2Style = useAnimatedStyle(() => ({ transform: [{ translateY: dot2.value }] }));
  const d3Style = useAnimatedStyle(() => ({ transform: [{ translateY: dot3.value }] }));

  return (
    <View style={{ flexDirection: 'row', gap: 4, padding: 4 }}>
      {[d1Style, d2Style, d3Style].map((style, i) => (
        <Animated.View
          key={i}
          style={[
            style,
            {
              width: 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: colors.primary,
            },
          ]}
        />
      ))}
    </View>
  );
}

export default function AIAssistantScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const { user } = useAuthStore();

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `नमस्कार ${user?.name ?? 'नागरिक'}! 🙏 मी तुमचा ग्रामपंचायत AI सहायक आहे. तुम्हाला कसे मदत करू?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const sendMessage = async (text?: string) => {
    const msgText = text ?? input.trim();
    if (!msgText) return;
    Keyboard.dismiss();
    setInput('');

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: msgText,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsThinking(true);

    // Mock AI response
    await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));

    const responses: Record<string, string> = {
      'जन्म': 'जन्म प्रमाणपत्रासाठी: १) "नागरिक सेवा" विभागात जा २) "जन्म प्रमाणपत्र" निवडा ३) फॉर्म भरा ४) आवश्यक कागदपत्रे अपलोड करा. साधारण ७ कार्यालयीन दिवसांत मिळेल.',
      'birth': 'For Birth Certificate: 1) Go to Citizen Services 2) Select "Birth Certificate" 3) Fill the form 4) Upload required documents. Takes 7 working days.',
      'कर': 'तुमची पाणीपट्टी: ₹१,०००  |  मालमत्ता कर: ₹१,८४०. एकूण थकबाकी: ₹२,८४०. "देयके" विभागात जाऊन आत्ताच भरा.',
      'तक्रार': 'तक्रार नोंदवण्यासाठी: "तक्रार" टॅबवर जा → "नवीन तक्रार" → श्रेणी निवडा → फोटो जोडा → सबमिट करा. तुम्हाला SMS द्वारे अपडेट मिळेल.',
      'ग्रामसभा': 'पुढील ग्रामसभा: दिनांक २५ मे २०२६, सायंकाळी ५ वाजता, ग्रामपंचायत कार्यालय. विषय: रस्ता दुरुस्ती, पाणी पुरवठा.',
      'योजना': 'तुमच्यासाठी उपलब्ध योजना: PM आवास योजना (₹१.२ लाख), किसान सन्मान निधी (₹६०००/वर्ष), महाश्वेता योजना (मोफत उपचार). "योजना" विभागात अधिक पहा.',
    };

    let replyText = MOCK_ANSWERS.default;
    for (const [key, val] of Object.entries(responses)) {
      if (msgText.toLowerCase().includes(key.toLowerCase())) {
        replyText = val;
        break;
      }
    }

    setIsThinking(false);
    setMessages((prev) => [
      ...prev,
      {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: replyText,
        timestamp: new Date(),
      },
    ]);

    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#0a2a1e', '#0F4C35']}
        style={{
          padding: 20,
          paddingTop: 16,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 14,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <View style={{
          width: 44,
          height: 44,
          borderRadius: 22,
          backgroundColor: 'rgba(255,255,255,0.15)',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1.5,
          borderColor: 'rgba(255,255,255,0.3)',
        }}>
          <Ionicons name="sparkles" size={22} color="#fbbf24" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 16, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
            {t('aiAssistant.title')}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#4ade80' }} />
            <Text style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', fontFamily: fonts.regular }}>
              Online
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            backgroundColor: 'rgba(255,255,255,0.1)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onPress={() => setMessages([{ id: 'welcome', role: 'assistant', text: `नमस्कार! मी तुमचा AI सहायक आहे. 🙏`, timestamp: new Date() }])}
        >
          <Ionicons name="refresh" size={16} color="rgba(255,255,255,0.8)" />
        </TouchableOpacity>
      </LinearGradient>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, gap: 12 }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {/* Suggested questions (only when few messages) */}
          {messages.length <= 1 && (
            <Animated.View entering={FadeInDown.delay(200).springify()} style={{ gap: 8 }}>
              <Text style={{
                fontSize: 12,
                fontFamily: fonts.semiBold,
                color: colors.textTertiary,
                textTransform: 'uppercase',
                letterSpacing: 1,
                textAlign: 'center',
              }}>
                {t('aiAssistant.suggested')}
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
                {SUGGESTED_QUESTIONS_KEYS.map((key) => (
                  <TouchableOpacity
                    key={key}
                    onPress={() => sendMessage(t(key as any))}
                    style={{
                      backgroundColor: colors.primaryMuted,
                      borderRadius: radius.full,
                      paddingHorizontal: 14,
                      paddingVertical: 8,
                      borderWidth: 1,
                      borderColor: `${colors.primary}30`,
                    }}
                  >
                    <Text style={{ fontSize: 12, fontFamily: fonts.medium, color: colors.primary }}>
                      {t(key as any)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Animated.View>
          )}

          {/* Chat messages */}
          {messages.map((msg) => (
            <Animated.View
              key={msg.id}
              entering={msg.role === 'user' ? FadeInRight.springify() : FadeInLeft.springify()}
              style={{
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '82%',
              }}
            >
              {msg.role === 'assistant' && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <View style={{
                    width: 22,
                    height: 22,
                    borderRadius: 11,
                    backgroundColor: colors.primaryMuted,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Ionicons name="sparkles" size={11} color={colors.primary} />
                  </View>
                  <Text style={{ fontSize: 10, fontFamily: fonts.medium, color: colors.textTertiary }}>
                    AI सहायक
                  </Text>
                </View>
              )}

              <View style={{
                backgroundColor: msg.role === 'user' ? colors.primary : colors.card,
                borderRadius: msg.role === 'user'
                  ? 18
                  : 18,
                borderBottomRightRadius: msg.role === 'user' ? 4 : 18,
                borderBottomLeftRadius:  msg.role === 'user' ? 18 : 4,
                padding: 12,
                ...shadow.xs,
                borderWidth: msg.role === 'assistant' ? 1 : 0,
                borderColor: colors.borderLight,
              }}>
                <Text style={{
                  fontSize: 14,
                  fontFamily: fonts.regular,
                  color: msg.role === 'user' ? '#fff' : colors.text,
                  lineHeight: 22,
                }}>
                  {msg.text}
                </Text>
              </View>
              <Text style={{
                fontSize: 9,
                fontFamily: fonts.regular,
                color: colors.textTertiary,
                marginTop: 3,
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              }}>
                {msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </Animated.View>
          ))}

          {/* Typing indicator */}
          {isThinking && (
            <Animated.View
              entering={FadeInLeft.springify()}
              style={{
                alignSelf: 'flex-start',
                backgroundColor: colors.card,
                borderRadius: 18,
                borderBottomLeftRadius: 4,
                padding: 12,
                borderWidth: 1,
                borderColor: colors.borderLight,
              }}
            >
              <TypingIndicator />
            </Animated.View>
          )}
        </ScrollView>

        {/* Input bar */}
        <View style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          padding: 12,
          paddingBottom: Platform.OS === 'ios' ? 24 : 16,
          gap: 8,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
        }}>
          {/* Voice button */}
          <TouchableOpacity
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: colors.primaryMuted,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: 1.5,
              borderColor: `${colors.primary}30`,
            }}
          >
            <Ionicons name="mic" size={20} color={colors.primary} />
          </TouchableOpacity>

          {/* Text input */}
          <View style={{
            flex: 1,
            backgroundColor: colors.inputBg,
            borderRadius: 24,
            borderWidth: 1.5,
            borderColor: colors.inputBorder,
            paddingHorizontal: 16,
            paddingVertical: 10,
            maxHeight: 120,
          }}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder={t('aiAssistant.placeholder')}
              placeholderTextColor={colors.placeholder}
              multiline
              style={{
                fontSize: 14,
                fontFamily: fonts.regular,
                color: colors.text,
                padding: 0,
              }}
            />
          </View>

          {/* Send button */}
          <TouchableOpacity
            onPress={() => sendMessage()}
            disabled={!input.trim()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: input.trim() ? colors.primary : colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: input.trim() ? 0 : 1.5,
              borderColor: colors.border,
              opacity: input.trim() ? 1 : 0.5,
            }}
          >
            <Ionicons
              name="send"
              size={18}
              color={input.trim() ? '#fff' : colors.iconMuted}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
