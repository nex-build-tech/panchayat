import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, G } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@hooks/useTheme';
import { useAuthStore } from '@store/authStore';
import type { ColorThemeKey } from '@theme/colorThemes';
import { Button } from '@components/ui/Button';
import { VillageBannerView } from '@components/shared/VillageBannerView';
import { MAHARASHTRA_VILLAGES, searchVillages, type VillageEntry } from '@constants/villages';

const { width: SW } = Dimensions.get('window');

// Small lotus petal for header decoration
function petalPath(rIn: number, rOut: number, w: number): string {
  const h  = rOut - rIn;
  const c1 = rIn + h * 0.4;
  const c2 = rOut - h * 0.15;
  return [
    `M 0 ${-rIn}`,
    `C ${w} ${-c1} ${w * 0.72} ${-c2} 0 ${-rOut}`,
    `C ${-w * 0.72} ${-c2} ${-w} ${-c1} 0 ${-rIn}`,
    'Z',
  ].join(' ');
}

const VILLAGE_THEMES: Record<string, ColorThemeKey> = {
  Nerle:       'nerleGreen',
  Kole:        'koleWine',
  Yewalewadi:  'yewalewadiBlueTeal',
};

export default function SignupScreen() {
  const { colors, gradients, fonts, radius, shadow, setColorTheme } = useTheme();
  const { completeProfile, markVillageBannerSeen } = useAuthStore();

  const [fullName, setFullName]               = useState('');
  const [mobile, setMobile]                   = useState('');
  const [villageQuery, setVillageQuery]       = useState('');
  const [selectedVillage, setSelectedVillage] = useState<VillageEntry | null>(null);
  const [showDropdown, setShowDropdown]       = useState(false);
  const [showBanner, setShowBanner]           = useState(false);
  const [errors, setErrors]                   = useState<{ name?: string; mobile?: string; village?: string }>({});

  const filteredVillages = useMemo(
    () => (showDropdown ? searchVillages(villageQuery) : []),
    [villageQuery, showDropdown],
  );

  const handleVillageSelect = (v: VillageEntry) => {
    setSelectedVillage(v);
    setVillageQuery(`${v.village} — ${v.villageName}`);
    setShowDropdown(false);
    setErrors((e) => ({ ...e, village: undefined }));
  };

  const validate = () => {
    const errs: typeof errors = {};
    if (!fullName.trim() || fullName.trim().length < 2) errs.name = 'कृपया आपले पूर्ण नाव प्रविष्ट करा';
    if (!mobile.trim() || !/^\d{10}$/.test(mobile.trim())) errs.mobile = 'कृपया 10 अंकी मोबाईल नंबर प्रविष्ट करा';
    if (!selectedVillage) errs.village = 'कृपया आपले गाव निवडा';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    completeProfile({
      id: `u${Date.now()}`,
      name: fullName.trim(),
      mobile: mobile.trim(),
      role: 'citizen',
      village:  selectedVillage!.village,
      taluka:   selectedVillage!.taluka,
      district: selectedVillage!.district,
      ward: 'वार्ड १',
      isVerified: true,
      createdAt: new Date().toISOString(),
    });
    const villageTheme = VILLAGE_THEMES[selectedVillage!.villageName];
    if (villageTheme) setColorTheme(villageTheme);
    setShowBanner(true);
  };

  const handleBannerFinish = () => {
    markVillageBannerSeen();
    router.replace('/(tabs)');
  };

  const HEADER_H = 260;
  const LOGO_SIZE = 86;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>

      {/* ── Header ─────────────────────────────────────────── */}
      <LinearGradient
        colors={['#05001a', '#15004a', '#1e0060']}
        style={{ height: HEADER_H, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 28 }}
      >
        {/* Decorative mini mandala in header */}
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
          <Svg width={200} height={200} viewBox="-100 -100 200 200">
            {/* Faint outer ring */}
            <Circle cx="0" cy="0" r="92" fill="none" stroke="rgba(212,175,55,0.18)" strokeWidth="1" />
            <Circle cx="0" cy="0" r="80" fill="none" stroke="rgba(212,175,55,0.12)" strokeWidth="0.7" />
            {/* 8 saffron petals */}
            {Array.from({ length: 8 }).map((_, i) => (
              <G key={i} transform={`rotate(${i * 45})`}>
                <Path d={petalPath(32, 72, 11)} fill="#FF9933" opacity={0.35} />
              </G>
            ))}
            {/* 8 gold inner petals */}
            {Array.from({ length: 8 }).map((_, i) => (
              <G key={i} transform={`rotate(${22.5 + i * 45})`}>
                <Path d={petalPath(26, 52, 8)} fill="#D4AF37" opacity={0.3} />
              </G>
            ))}
            {/* Dot ring */}
            {Array.from({ length: 16 }).map((_, i) => {
              const ang = (i * 22.5) * Math.PI / 180;
              return (
                <Circle
                  key={i}
                  cx={Math.cos(ang) * 82}
                  cy={Math.sin(ang) * 82}
                  r={i % 2 === 0 ? 2 : 1.2}
                  fill={i % 2 === 0 ? '#D4AF37' : 'rgba(212,175,55,0.5)'}
                />
              );
            })}
          </Svg>
        </View>

        {/* Logo box */}
        <View style={{
          width: LOGO_SIZE, height: LOGO_SIZE,
          borderRadius: 26,
          backgroundColor: 'rgba(255,255,255,0.1)',
          borderWidth: 2, borderColor: 'rgba(212,175,55,0.5)',
          alignItems: 'center', justifyContent: 'center',
          marginBottom: 14,
        }}>
          <LinearGradient
            colors={['rgba(212,175,55,0.2)', 'rgba(255,153,51,0.08)']}
            style={{ position: 'absolute', inset: 0, borderRadius: 26 }}
          />
          <Ionicons name="leaf" size={42} color="#D4AF37" />
        </View>

        <Text style={{
          fontSize: 24, fontFamily: 'Poppins_800ExtraBold',
          color: '#FFF8DC', textAlign: 'center', letterSpacing: 0.3,
          textShadowColor: 'rgba(212,175,55,0.4)',
          textShadowOffset: { width: 0, height: 0 },
          textShadowRadius: 12,
        }}>
          स्मार्ट ग्रामपंचायत
        </Text>
        <Text style={{
          fontSize: 12, fontFamily: 'Poppins_400Regular',
          color: 'rgba(212,175,55,0.7)', letterSpacing: 3, marginTop: 3,
        }}>
          SMART GRAM PANCHAYAT
        </Text>
      </LinearGradient>

      {/* ── Form ───────────────────────────────────────────── */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{ padding: 24, paddingTop: 24, paddingBottom: 48 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Section header */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 20, fontFamily: 'Poppins_700Bold', color: colors.text }}>
              नोंदणी करा
            </Text>
            <Text style={{ fontSize: 13, fontFamily: fonts.regular, color: colors.textSecondary, marginTop: 3 }}>
              Register once — sign in automatically from next time
            </Text>
          </View>

          {/* Card */}
          <View style={{
            backgroundColor: colors.surface,
            borderRadius: radius.xl,
            padding: 20, gap: 18,
            borderWidth: 1, borderColor: colors.border,
            ...shadow.md,
          }}>

            {/* Full Name */}
            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.textSecondary }}>
                पूर्ण नाव (Full Name) *
              </Text>
              <View style={{
                height: 52, borderRadius: radius.lg,
                backgroundColor: colors.inputBg,
                borderWidth: 1.5,
                borderColor: errors.name ? colors.error : colors.inputBorder,
                flexDirection: 'row', alignItems: 'center',
              }}>
                <View style={{ width: 44, alignItems: 'center' }}>
                  <Ionicons name="person-outline" size={18} color={colors.textTertiary} />
                </View>
                <TextInput
                  placeholder="उदा. रामदास पाटील"
                  placeholderTextColor={colors.textTertiary}
                  value={fullName}
                  onChangeText={(t) => {
                    setFullName(t);
                    if (errors.name) setErrors((e) => ({ ...e, name: undefined }));
                  }}
                  style={{
                    flex: 1, fontSize: 15,
                    fontFamily: fonts.regular, color: colors.text, paddingRight: 12,
                  }}
                />
              </View>
              {errors.name && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                  <Ionicons name="alert-circle" size={13} color={colors.error} />
                  <Text style={{ fontSize: 12, color: colors.error, fontFamily: fonts.regular }}>
                    {errors.name}
                  </Text>
                </View>
              )}
            </View>

            {/* Mobile Number */}
            <View style={{ gap: 6 }}>
              <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.textSecondary }}>
                मोबाईल नंबर (Mobile Number) *
              </Text>
              <View style={{
                height: 52, borderRadius: radius.lg,
                backgroundColor: colors.inputBg,
                borderWidth: 1.5,
                borderColor: errors.mobile ? colors.error : colors.inputBorder,
                flexDirection: 'row', alignItems: 'center',
              }}>
                <View style={{ width: 44, alignItems: 'center' }}>
                  <Ionicons name="call-outline" size={18} color={colors.textTertiary} />
                </View>
                <Text style={{ fontSize: 15, fontFamily: fonts.regular, color: colors.textTertiary, marginRight: 4 }}>
                  +91
                </Text>
                <TextInput
                  placeholder="१२३४५६७८९०"
                  placeholderTextColor={colors.textTertiary}
                  value={mobile}
                  onChangeText={(t) => {
                    setMobile(t.replace(/\D/g, '').slice(0, 10));
                    if (errors.mobile) setErrors((e) => ({ ...e, mobile: undefined }));
                  }}
                  keyboardType="phone-pad"
                  maxLength={10}
                  style={{
                    flex: 1, fontSize: 15,
                    fontFamily: fonts.regular, color: colors.text, paddingRight: 12,
                  }}
                />
              </View>
              {errors.mobile && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                  <Ionicons name="alert-circle" size={13} color={colors.error} />
                  <Text style={{ fontSize: 12, color: colors.error, fontFamily: fonts.regular }}>
                    {errors.mobile}
                  </Text>
                </View>
              )}
            </View>

            {/* Village search */}
            <View style={{ gap: 6, zIndex: 10 }}>
              <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.textSecondary }}>
                गाव निवडा (Select Village) *
              </Text>
              <View style={{
                height: 52, borderRadius: radius.lg,
                backgroundColor: colors.inputBg,
                borderWidth: 1.5,
                borderColor: showDropdown
                  ? colors.inputFocus
                  : errors.village
                    ? colors.error
                    : colors.inputBorder,
                flexDirection: 'row', alignItems: 'center',
              }}>
                <View style={{ width: 44, alignItems: 'center' }}>
                  <Ionicons name="location-outline" size={18} color={colors.textTertiary} />
                </View>
                <TextInput
                  placeholder="गावाचे नाव शोधा..."
                  placeholderTextColor={colors.textTertiary}
                  value={villageQuery}
                  onChangeText={(t) => {
                    setVillageQuery(t);
                    setSelectedVillage(null);
                    setShowDropdown(true);
                    if (errors.village) setErrors((e) => ({ ...e, village: undefined }));
                  }}
                  onFocus={() => setShowDropdown(true)}
                  style={{
                    flex: 1, fontSize: 15,
                    fontFamily: fonts.regular, color: colors.text,
                  }}
                />
                {selectedVillage ? (
                  <TouchableOpacity
                    onPress={() => { setSelectedVillage(null); setVillageQuery(''); setShowDropdown(false); }}
                    style={{ paddingRight: 12 }}
                  >
                    <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
                  </TouchableOpacity>
                ) : (
                  <Ionicons
                    name={showDropdown ? 'chevron-up' : 'chevron-down'}
                    size={16} color={colors.textTertiary}
                    style={{ marginRight: 12 }}
                  />
                )}
              </View>

              {/* Dropdown */}
              {showDropdown && filteredVillages.length > 0 && (
                <View style={{
                  position: 'absolute', top: 84, left: 0, right: 0,
                  backgroundColor: colors.surface,
                  borderRadius: radius.lg, borderWidth: 1.5,
                  borderColor: colors.inputFocus,
                  maxHeight: 210, overflow: 'hidden',
                  zIndex: 20, ...shadow.md,
                }}>
                  <FlatList
                    data={filteredVillages.slice(0, 7)}
                    keyExtractor={(item) => item.id}
                    keyboardShouldPersistTaps="handled"
                    renderItem={({ item, index }) => (
                      <TouchableOpacity
                        onPress={() => handleVillageSelect(item)}
                        style={{
                          flexDirection: 'row', alignItems: 'center',
                          paddingHorizontal: 14, paddingVertical: 11, gap: 10,
                          borderTopWidth: index > 0 ? 0.5 : 0,
                          borderTopColor: colors.border,
                        }}
                      >
                        <View style={{
                          width: 32, height: 32, borderRadius: 8,
                          backgroundColor: `${colors.primary}18`,
                          alignItems: 'center', justifyContent: 'center',
                        }}>
                          <Ionicons name="location" size={15} color={colors.primary} />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontSize: 14, fontFamily: fonts.semiBold, color: colors.text }}>
                            {item.village}
                            {'  '}
                            <Text style={{ fontFamily: fonts.regular, color: colors.textSecondary }}>
                              {item.villageName}
                            </Text>
                          </Text>
                          <Text style={{ fontSize: 11, fontFamily: fonts.regular, color: colors.textTertiary, marginTop: 1 }}>
                            {item.talukaName} · {item.districtName}
                          </Text>
                        </View>
                      </TouchableOpacity>
                    )}
                  />
                </View>
              )}

              {errors.village && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                  <Ionicons name="alert-circle" size={13} color={colors.error} />
                  <Text style={{ fontSize: 12, color: colors.error, fontFamily: fonts.regular }}>
                    {errors.village}
                  </Text>
                </View>
              )}
            </View>

            {/* Taluka / District auto-fill */}
            {selectedVillage && (
              <View style={{ flexDirection: 'row', gap: 10, zIndex: 1 }}>
                {[
                  { label: 'तालुका', value: selectedVillage.taluka, icon: 'map-outline' as const },
                  { label: 'जिल्हा',  value: selectedVillage.district, icon: 'business-outline' as const },
                ].map((f) => (
                  <View key={f.label} style={{
                    flex: 1, backgroundColor: `${colors.primary}10`,
                    borderRadius: radius.lg, padding: 12,
                    borderWidth: 1, borderColor: `${colors.primary}20`,
                    flexDirection: 'row', alignItems: 'center', gap: 8,
                  }}>
                    <Ionicons name={f.icon} size={14} color={colors.primary} />
                    <View>
                      <Text style={{ fontSize: 10, fontFamily: fonts.regular, color: colors.textTertiary }}>{f.label}</Text>
                      <Text style={{ fontSize: 13, fontFamily: fonts.semiBold, color: colors.text }}>{f.value}</Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

            <Button
              label="नोंदणी करा — Register"
              variant="primary"
              gradient
              size="lg"
              fullWidth
              onPress={handleSubmit}
            />
          </View>

          {/* Quick-pick popular villages */}
          <View style={{ marginTop: 28, gap: 12 }}>
            <Text style={{ fontSize: 13, fontFamily: fonts.medium, color: colors.textSecondary }}>
              डेमो गावे (Demo Villages)
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {MAHARASHTRA_VILLAGES.filter(v => ['Nerle','Kole','Yewalewadi'].includes(v.villageName)).concat(MAHARASHTRA_VILLAGES.slice(0, 9)).map((v) => (
                <TouchableOpacity
                  key={v.id}
                  onPress={() => handleVillageSelect(v)}
                  style={{
                    paddingHorizontal: 14, paddingVertical: 7,
                    borderRadius: radius.full,
                    backgroundColor: selectedVillage?.id === v.id ? colors.primary : colors.surface,
                    borderWidth: 1.5,
                    borderColor: selectedVillage?.id === v.id ? colors.primary : colors.border,
                  }}
                >
                  <Text style={{
                    fontSize: 13, fontFamily: fonts.medium,
                    color: selectedVillage?.id === v.id ? '#fff' : colors.textSecondary,
                  }}>
                    {v.village}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Footer note */}
          <View style={{
            flexDirection: 'row', alignItems: 'center', gap: 8,
            marginTop: 24, marginBottom: 8,
            backgroundColor: colors.successBg,
            borderRadius: radius.md, padding: 12,
          }}>
            <Ionicons name="shield-checkmark" size={16} color={colors.success} />
            <Text style={{
              flex: 1, fontSize: 12, fontFamily: fonts.regular,
              color: colors.success, lineHeight: 18,
            }}>
              एकदाच नोंदणी — पुढच्या वेळी आपोआप प्रवेश होईल.
            </Text>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Village welcome banner overlay */}
      {showBanner && selectedVillage && (
        <VillageBannerView
          villageName={selectedVillage.village}
          villageName_en={selectedVillage.villageName}
          taluka={selectedVillage.taluka}
          district={selectedVillage.district}
          onFinish={handleBannerFinish}
        />
      )}
    </View>
  );
}
