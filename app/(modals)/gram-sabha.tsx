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
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@hooks/useTheme';
import { Badge } from '@components/ui/Badge';
import { Card } from '@components/ui/Card';
import { Button } from '@components/ui/Button';

const MEETINGS = [
  {
    id: 'm1',
    title: 'मासिक ग्रामसभा बैठक',
    date: '25 May 2026',
    time: '5:00 PM',
    venue: 'ग्रामपंचायत कार्यालय',
    status: 'upcoming',
    attendees: 0,
    agenda: [
      'रस्ता दुरुस्ती प्रस्ताव',
      'पाणी पुरवठा सुधारणा',
      'स्वच्छता अभियान',
      'नवीन योजना अंमलबजावणी',
    ],
  },
  {
    id: 'm2',
    title: 'विशेष ग्रामसभा बैठक',
    date: '30 Apr 2026',
    time: '4:00 PM',
    venue: 'ग्रामपंचायत कार्यालय',
    status: 'completed',
    attendees: 142,
    agenda: [
      'वार्षिक बजेट मंजुरी',
      'शाळा दुरुस्ती निधी',
    ],
  },
];

const POLLS = [
  {
    id: 'p1',
    question: 'नवीन रस्त्यासाठी तुमचा मार्ग निवडा',
    options: [
      { id: 'o1', text: 'मुख्य रस्ता → वार्ड ३', votes: 48 },
      { id: 'o2', text: 'बाजारपेठ → शाळा', votes: 32 },
      { id: 'o3', text: 'हॉस्पिटल → वार्ड १', votes: 26 },
    ],
    totalVotes: 106,
    deadline: '24 May 2026',
    userVoted: false,
  },
];

export default function GramSabhaScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'meetings' | 'polls'>('meetings');
  const [selectedVote, setSelectedVote] = useState<Record<string, string>>({});
  const [votedPolls, setVotedPolls] = useState<string[]>([]);

  const handleVote = (pollId: string, optionId: string) => {
    setSelectedVote((prev) => ({ ...prev, [pollId]: optionId }));
  };

  const submitVote = (pollId: string) => {
    if (!selectedVote[pollId]) return;
    setVotedPolls((prev) => [...prev, pollId]);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <LinearGradient
        colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#065f46', '#10b981']}
        style={{ padding: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <View>
            <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: '#fff' }}>
              {t('gramSabha.title')}
            </Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: 'rgba(0,0,0,0.2)',
          borderRadius: radius.xl,
          padding: 4,
          gap: 4,
        }}>
          {[
            { id: 'meetings', label: t('gramSabha.meetings'), icon: 'people' },
            { id: 'polls',    label: t('gramSabha.polls'),    icon: 'bar-chart' },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id as any)}
              style={{
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                paddingVertical: 8,
                borderRadius: radius.lg,
                backgroundColor: activeTab === tab.id ? '#fff' : 'transparent',
              }}
            >
              <Ionicons
                name={tab.icon as any}
                size={14}
                color={activeTab === tab.id ? '#065f46' : 'rgba(255,255,255,0.75)'}
              />
              <Text style={{
                fontSize: 13,
                fontFamily: fonts.semiBold,
                color: activeTab === tab.id ? '#065f46' : 'rgba(255,255,255,0.75)',
              }}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={{ padding: 16, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'meetings' && MEETINGS.map((meeting, idx) => (
          <Animated.View key={meeting.id} entering={FadeInDown.delay(idx * 80).springify()}>
            <Card variant="elevated">
              <View style={{ gap: 14 }}>
                {/* Header */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontFamily: fonts.semiBold, color: colors.text }}>
                      {meeting.title}
                    </Text>
                  </View>
                  <Badge
                    label={meeting.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                    variant={meeting.status === 'upcoming' ? 'primary' : 'success'}
                    dot
                  />
                </View>

                {/* Details */}
                <View style={{ gap: 8 }}>
                  {[
                    { icon: 'calendar', text: meeting.date },
                    { icon: 'time',     text: meeting.time },
                    { icon: 'location', text: meeting.venue },
                  ].map(({ icon, text }) => (
                    <View key={text} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <View style={{
                        width: 28,
                        height: 28,
                        borderRadius: 8,
                        backgroundColor: colors.primaryMuted,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Ionicons name={icon as any} size={14} color={colors.primary} />
                      </View>
                      <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.textSecondary }}>
                        {text}
                      </Text>
                    </View>
                  ))}
                </View>

                {/* Agenda */}
                <View style={{
                  backgroundColor: colors.surface,
                  borderRadius: radius.lg,
                  padding: 12,
                  gap: 8,
                }}>
                  <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: colors.textTertiary, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    {t('gramSabha.agenda')}
                  </Text>
                  {meeting.agenda.map((item, i) => (
                    <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <View style={{
                        width: 18,
                        height: 18,
                        borderRadius: 9,
                        backgroundColor: colors.primaryMuted,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                        <Text style={{ fontSize: 9, fontFamily: fonts.bold, color: colors.primary }}>
                          {i + 1}
                        </Text>
                      </View>
                      <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.text, flex: 1 }}>
                        {item}
                      </Text>
                    </View>
                  ))}
                </View>

                {meeting.status === 'upcoming' && (
                  <Button
                    label="Set Reminder"
                    variant="outline"
                    size="md"
                    fullWidth
                    leftIcon={<Ionicons name="alarm-outline" size={16} color={colors.primary} />}
                    onPress={() => {}}
                  />
                )}

                {meeting.status === 'completed' && meeting.attendees > 0 && (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Ionicons name="people" size={14} color={colors.textTertiary} />
                    <Text style={{ fontSize: 12, color: colors.textTertiary, fontFamily: fonts.regular }}>
                      {meeting.attendees} {t('gramSabha.attendance')}
                    </Text>
                  </View>
                )}
              </View>
            </Card>
          </Animated.View>
        ))}

        {activeTab === 'polls' && POLLS.map((poll, idx) => {
          const hasVoted = votedPolls.includes(poll.id) || poll.userVoted;
          return (
            <Animated.View key={poll.id} entering={FadeInDown.delay(idx * 80).springify()}>
              <Card variant="elevated">
                <View style={{ gap: 14 }}>
                  <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                    <View style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: colors.primaryMuted,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Ionicons name="bar-chart" size={18} color={colors.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text, lineHeight: 20 }}>
                        {poll.question}
                      </Text>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 }}>
                        <Ionicons name="time-outline" size={11} color={colors.textTertiary} />
                        <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                          Deadline: {poll.deadline}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={{ gap: 8 }}>
                    {poll.options.map((option) => {
                      const pct = Math.round((option.votes / poll.totalVotes) * 100);
                      const isSelected = selectedVote[poll.id] === option.id;
                      return (
                        <TouchableOpacity
                          key={option.id}
                          onPress={() => !hasVoted && handleVote(poll.id, option.id)}
                          activeOpacity={0.8}
                          style={{
                            borderRadius: radius.lg,
                            overflow: 'hidden',
                            borderWidth: 1.5,
                            borderColor: isSelected ? colors.primary : colors.border,
                            backgroundColor: isSelected ? colors.primaryMuted : colors.surface,
                          }}
                        >
                          {hasVoted && (
                            <View style={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              bottom: 0,
                              width: `${pct}%`,
                              backgroundColor: `${colors.primary}18`,
                            }} />
                          )}
                          <View style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: 12,
                          }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                              <View style={{
                                width: 18,
                                height: 18,
                                borderRadius: 9,
                                borderWidth: 2,
                                borderColor: isSelected ? colors.primary : colors.border,
                                backgroundColor: isSelected ? colors.primary : 'transparent',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}>
                                {isSelected && <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff' }} />}
                              </View>
                              <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.text }}>
                                {option.text}
                              </Text>
                            </View>
                            {hasVoted && (
                              <Text style={{ fontSize: 12, fontFamily: fonts.semiBold, color: colors.primary }}>
                                {pct}%
                              </Text>
                            )}
                          </View>
                        </TouchableOpacity>
                      );
                    })}
                  </View>

                  {!hasVoted ? (
                    <Button
                      label={t('gramSabha.vote')}
                      variant="primary"
                      gradient
                      size="md"
                      fullWidth
                      disabled={!selectedVote[poll.id]}
                      onPress={() => submitVote(poll.id)}
                    />
                  ) : (
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      backgroundColor: colors.successBg,
                      borderRadius: radius.lg,
                      padding: 10,
                    }}>
                      <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                      <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.success }}>
                        Vote submitted! ({poll.totalVotes} total votes)
                      </Text>
                    </View>
                  )}
                </View>
              </Card>
            </Animated.View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
