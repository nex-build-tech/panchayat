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
import { Button } from '@components/ui/Button';
import { EmptyState } from '@components/ui/EmptyState';

const COMPLAINT_CATEGORIES = [
  { id: 'water_leakage', icon: 'water',       color: '#3b82f6', labelKey: 'complaints.waterLeakage' },
  { id: 'garbage',       icon: 'trash',        color: '#22c55e', labelKey: 'complaints.garbage'      },
  { id: 'road_damage',   icon: 'car',          color: '#f59e0b', labelKey: 'complaints.roadDamage'   },
  { id: 'street_light',  icon: 'bulb',         color: '#fbbf24', labelKey: 'complaints.streetLight'  },
  { id: 'drainage',      icon: 'git-network',  color: '#8b5cf6', labelKey: 'complaints.drainage'     },
  { id: 'electricity',   icon: 'flash',        color: '#f97316', labelKey: 'complaints.electricity'  },
];

const MOCK_MY_COMPLAINTS = [
  {
    id: 'c001',
    number: 'CMP-2026-0089',
    category: 'water_leakage',
    categoryIcon: 'water',
    categoryColor: '#3b82f6',
    description: 'मुख्य रस्त्यावर पाईपमधून पाणी गळत आहे. खूप पाणी वाया जात आहे.',
    status: 'in_progress',
    date: '15 May 2026',
    location: 'वार्ड ३, मुख्य रस्ता',
  },
  {
    id: 'c002',
    number: 'CMP-2026-0076',
    category: 'street_light',
    categoryIcon: 'bulb',
    categoryColor: '#fbbf24',
    description: 'शाळेसमोरील पथदीप ३ दिवसांपासून बंद आहे.',
    status: 'resolved',
    date: '10 May 2026',
    location: 'वार्ड १, शाळा परिसर',
  },
  {
    id: 'c003',
    number: 'CMP-2026-0065',
    category: 'garbage',
    categoryIcon: 'trash',
    categoryColor: '#22c55e',
    description: 'बाजाराजवळ कचऱ्याचा ढीग साचला आहे.',
    status: 'pending',
    date: '5 May 2026',
    location: 'वार्ड २, बाजार पेठ',
  },
];

const statusConfig: Record<string, { label: string; variant: any; icon: string }> = {
  pending:     { label: 'Pending',     variant: 'warning', icon: 'time-outline'       },
  assigned:    { label: 'Assigned',    variant: 'info',    icon: 'person-outline'     },
  in_progress: { label: 'In Progress', variant: 'primary', icon: 'sync-outline'       },
  resolved:    { label: 'Resolved',    variant: 'success', icon: 'checkmark-circle'   },
  closed:      { label: 'Closed',      variant: 'secondary', icon: 'close-circle'     },
};

export default function ComplaintsScreen() {
  const { t } = useTranslation();
  const { colors, gradients, fonts, radius, shadow, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<'my' | 'new'>('my');

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <LinearGradient
        colors={isDark ? ['#0a0f1a', '#0d1520'] : ['#dc2626', '#ef4444']}
        style={{
          paddingTop: Platform.OS === 'ios' ? 56 : 44,
          paddingBottom: 24,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 28,
          borderBottomRightRadius: 28,
        }}
      >
        <Text style={{ fontSize: 22, fontFamily: 'Poppins_700Bold', color: '#fff', marginBottom: 4 }}>
          {t('complaints.title')}
        </Text>
        <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: 'rgba(255,255,255,0.75)' }}>
          {t('complaints.subtitle')}
        </Text>

        {/* Tabs */}
        <View style={{
          flexDirection: 'row',
          backgroundColor: 'rgba(0,0,0,0.2)',
          borderRadius: radius.xl,
          padding: 4,
          marginTop: 16,
        }}>
          {[
            { id: 'my',  label: t('complaints.myComplaints') },
            { id: 'new', label: t('complaints.newComplaint') },
          ].map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id as any)}
              style={{
                flex: 1,
                paddingVertical: 8,
                borderRadius: radius.lg,
                backgroundColor: activeTab === tab.id ? '#fff' : 'transparent',
                alignItems: 'center',
              }}
            >
              <Text style={{
                fontSize: 13,
                fontFamily: fonts.semiBold,
                color: activeTab === tab.id ? '#dc2626' : 'rgba(255,255,255,0.75)',
              }}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: 20,
          paddingBottom: Platform.OS === 'ios' ? 100 : 80,
          gap: 16,
        }}
      >
        {activeTab === 'my' ? (
          <>
            {MOCK_MY_COMPLAINTS.length === 0 ? (
              <EmptyState
                icon="alert-circle-outline"
                title="No Complaints Yet"
                description="You haven't filed any complaints. Tap New Complaint to get started."
                actionLabel={t('complaints.newComplaint')}
                onAction={() => setActiveTab('new')}
              />
            ) : (
              MOCK_MY_COMPLAINTS.map((complaint, idx) => {
                const sc = statusConfig[complaint.status];
                return (
                  <Animated.View
                    key={complaint.id}
                    entering={FadeInDown.delay(idx * 60).springify()}
                  >
                    <Card
                      variant="elevated"
                      onPress={() => router.push(`/(modals)/complaint/${complaint.id}` as any)}
                    >
                      <View style={{ gap: 12 }}>
                        {/* Top row */}
                        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                          <View style={{
                            width: 44,
                            height: 44,
                            borderRadius: 14,
                            backgroundColor: `${complaint.categoryColor}18`,
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                            <Ionicons name={complaint.categoryIcon as any} size={22} color={complaint.categoryColor} />
                          </View>
                          <View style={{ flex: 1 }}>
                            <Text style={{
                              fontSize: 14,
                              fontFamily: fonts.semiBold,
                              color: colors.text,
                              lineHeight: 20,
                            }}>
                              {t(`complaints.${complaint.category}` as any)}
                            </Text>
                            <Text style={{
                              fontSize: 11,
                              fontFamily: fonts.regular,
                              color: colors.textTertiary,
                            }}>
                              {complaint.number}
                            </Text>
                          </View>
                          <Badge
                            label={sc.label}
                            variant={sc.variant}
                            dot
                          />
                        </View>

                        {/* Description */}
                        <Text style={{
                          fontSize: 13,
                          fontFamily: fonts.regular,
                          color: colors.textSecondary,
                          lineHeight: 20,
                        }}
                          numberOfLines={2}
                        >
                          {complaint.description}
                        </Text>

                        {/* Footer */}
                        <View style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                        }}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <Ionicons name="location-outline" size={12} color={colors.textTertiary} />
                            <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                              {complaint.location}
                            </Text>
                          </View>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <Ionicons name="calendar-outline" size={12} color={colors.textTertiary} />
                            <Text style={{ fontSize: 11, color: colors.textTertiary, fontFamily: fonts.regular }}>
                              {complaint.date}
                            </Text>
                          </View>
                        </View>
                      </View>
                    </Card>
                  </Animated.View>
                );
              })
            )}
          </>
        ) : (
          /* New Complaint Form */
          <View style={{ gap: 16 }}>
            <Text style={{ fontSize: 16, fontFamily: fonts.semiBold, color: colors.text }}>
              {t('complaints.selectCategory')}
            </Text>

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {COMPLAINT_CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => router.push(`/(modals)/new-complaint?category=${cat.id}` as any)}
                  activeOpacity={0.85}
                  style={{
                    width: '47%',
                    backgroundColor: colors.card,
                    borderRadius: radius.xl,
                    padding: 16,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    borderWidth: 1,
                    borderColor: colors.borderLight,
                    ...shadow.xs,
                  }}
                >
                  <View style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    backgroundColor: `${cat.color}18`,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <Ionicons name={cat.icon as any} size={22} color={cat.color} />
                  </View>
                  <Text style={{
                    fontSize: 12,
                    fontFamily: fonts.semiBold,
                    color: colors.text,
                    flex: 1,
                    lineHeight: 16,
                  }}>
                    {t(cat.labelKey)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Quick file button */}
            <Button
              label={t('complaints.submit')}
              variant="danger"
              size="lg"
              fullWidth
              leftIcon={<Ionicons name="add-circle" size={20} color="#fff" />}
              onPress={() => router.push('/(modals)/new-complaint' as any)}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}
