import React, { useEffect } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, G, Line } from 'react-native-svg';
import { VillageScene } from './VillageScene';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withRepeat,
  Easing,
  runOnJS,
  type SharedValue,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const { width: SW, height: SH } = Dimensions.get('window');

const C = {
  gold:      '#D4AF37',
  goldLight: '#FFD966',
  goldDim:   'rgba(212,175,55,0.5)',
  goldFaint: 'rgba(212,175,55,0.15)',
  saffron:   '#FF9933',
  cream:     '#FFF8DC',
  green1:    '#040e00',
  green2:    '#0a2a00',
  green3:    '#103800',
};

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

interface Props {
  villageName:      string;   // Marathi: "आंबोली"
  villageName_en:   string;   // English: "Amboli"
  taluka:           string;
  district:         string;
  onFinish:         () => void;
  showConfiguring?: boolean;  // true = first-time setup phase; false = straight to welcome
}

export const VillageBannerView: React.FC<Props> = ({
  villageName,
  villageName_en,
  taluka,
  district,
  onFinish,
  showConfiguring = true,
}) => {

  /* ─── Phase 1: "Configuring…" (0 → ~2400ms) ─── */
  const p1Opacity  = useSharedValue(0);
  const spinnerRot = useSharedValue(0);
  const progressW  = useSharedValue(0);
  const dot1       = useSharedValue(0);
  const dot2       = useSharedValue(0);
  const dot3       = useSharedValue(0);

  /* ─── Phase 2: "Welcome" (2200ms → ~5200ms) ─── */
  const p2Opacity   = useSharedValue(0);
  const p2Scale     = useSharedValue(0.82);
  const emblemScale = useSharedValue(0);
  const titleOp     = useSharedValue(0);
  const titleY      = useSharedValue(24);
  const subOp       = useSharedValue(0);
  const petalRot    = useSharedValue(0);
  const ringsScale  = useSharedValue(0.5);

  /* ─── Outer overlay ─── */
  const overlayOp = useSharedValue(1);

  useEffect(() => {
    if (showConfiguring) {
      /* ── Phase 1: Configuring (0 → 2400ms) ── */
      p1Opacity.value = withTiming(1, { duration: 300 });

      spinnerRot.value = withRepeat(
        withTiming(360, { duration: 1200, easing: Easing.linear }),
        -1, false,
      );
      progressW.value = withDelay(200,
        withTiming(1, { duration: 1800, easing: Easing.out(Easing.quad) }),
      );
      const dotSeq = (sv: SharedValue<number>, delay: number) => {
        sv.value = withDelay(delay,
          withRepeat(withTiming(1, { duration: 400 }), -1, true),
        );
      };
      dotSeq(dot1, 300);
      dotSeq(dot2, 550);
      dotSeq(dot3, 800);
      p1Opacity.value = withDelay(2000, withTiming(0, { duration: 400 }));

      /* ── Phase 2: Welcome (2200ms → 5200ms) ── */
      p2Opacity.value  = withDelay(2200, withTiming(1, { duration: 450 }));
      p2Scale.value    = withDelay(2200, withSpring(1, { damping: 14, stiffness: 90 }));
      ringsScale.value = withDelay(2300, withSpring(1, { damping: 12, stiffness: 80 }));
      petalRot.value   = withDelay(2200,
        withRepeat(withTiming(360, { duration: 16000, easing: Easing.linear }), -1, false),
      );
      emblemScale.value = withDelay(2500, withSpring(1, { damping: 10, stiffness: 150 }));
      titleOp.value    = withDelay(2700, withTiming(1, { duration: 450 }));
      titleY.value     = withDelay(2700, withSpring(0, { damping: 14, stiffness: 150 }));
      subOp.value      = withDelay(2950, withTiming(1, { duration: 400 }));

      overlayOp.value = withDelay(5200,
        withTiming(0, { duration: 700, easing: Easing.out(Easing.quad) }, () => {
          runOnJS(onFinish)();
        }),
      );
    } else {
      /* ── Welcome-only mode (returning user, no configuring phase) ── */
      p2Opacity.value  = withTiming(1, { duration: 400 });
      p2Scale.value    = withSpring(1, { damping: 14, stiffness: 90 });
      ringsScale.value = withDelay(100, withSpring(1, { damping: 12, stiffness: 80 }));
      petalRot.value   = withRepeat(
        withTiming(360, { duration: 16000, easing: Easing.linear }), -1, false,
      );
      emblemScale.value = withDelay(300, withSpring(1, { damping: 10, stiffness: 150 }));
      titleOp.value    = withDelay(450, withTiming(1, { duration: 450 }));
      titleY.value     = withDelay(450, withSpring(0, { damping: 14, stiffness: 150 }));
      subOp.value      = withDelay(650, withTiming(1, { duration: 400 }));

      overlayOp.value = withDelay(3400,
        withTiming(0, { duration: 600, easing: Easing.out(Easing.quad) }, () => {
          runOnJS(onFinish)();
        }),
      );
    }
  }, []);

  /* ── Animated styles ── */
  const overlayStyle = useAnimatedStyle(() => ({ opacity: overlayOp.value }));

  const p1Style = useAnimatedStyle(() => ({ opacity: p1Opacity.value }));

  const spinnerStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spinnerRot.value}deg` }],
  }));

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progressW.value * 100}%` as any,
  }));

  const dot1Style = useAnimatedStyle(() => ({ opacity: dot1.value }));
  const dot2Style = useAnimatedStyle(() => ({ opacity: dot2.value }));
  const dot3Style = useAnimatedStyle(() => ({ opacity: dot3.value }));

  const p2Style = useAnimatedStyle(() => ({
    opacity:   p2Opacity.value,
    transform: [{ scale: p2Scale.value }],
  }));

  const ringsStyle = useAnimatedStyle(() => ({
    transform: [{ scale: ringsScale.value }],
    opacity:   ringsScale.value,
  }));

  const petalStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${petalRot.value}deg` }],
  }));

  const emblemStyle = useAnimatedStyle(() => ({
    transform: [{ scale: emblemScale.value }],
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity:   titleOp.value,
    transform: [{ translateY: titleY.value }],
  }));

  const subStyle = useAnimatedStyle(() => ({ opacity: subOp.value }));

  const EMB = 70;

  return (
    <Animated.View style={[overlayStyle, {
      position: 'absolute', width: SW, height: SH, zIndex: 1000,
    }]}>
      <LinearGradient
        colors={[C.green1, C.green2, C.green3]}
        locations={[0, 0.5, 1]}
        style={{ flex: 1 }}
      >
        {/* Village landscape at the bottom of the banner */}
        <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: SH * 0.38, opacity: 0.28 }}>
          <VillageScene width={SW} height={SH * 0.38} isDark={false} village={villageName_en} />
        </View>
        {/* Background decoration SVG */}
        <View style={{ position: 'absolute', width: SW, height: SH }} pointerEvents="none">
          <Svg width={SW} height={SH}>
            {/* Stars */}
            {[
              [0.08,0.06,1.2,0.35],[0.28,0.09,0.8,0.25],[0.62,0.07,1.4,0.4],
              [0.86,0.12,1.0,0.3],[0.42,0.04,0.9,0.35],[0.93,0.05,1.2,0.4],
              [0.15,0.19,0.7,0.22],[0.75,0.17,1.1,0.28],[0.52,0.15,1.3,0.35],
              [0.05,0.38,0.9,0.25],[0.96,0.42,0.7,0.22],[0.22,0.68,1.1,0.3],
              [0.84,0.71,0.8,0.25],[0.48,0.73,1.4,0.35],[0.67,0.80,0.9,0.28],
              [0.12,0.83,1.2,0.35],[0.80,0.86,0.7,0.22],[0.36,0.90,1.0,0.3],
            ].map(([fx, fy, r, o], i) => (
              <Circle key={i} cx={fx * SW} cy={fy * SH} r={r}
                fill="rgba(255,248,220,0.6)" opacity={o} />
            ))}
            {/* Top border */}
            {Array.from({ length: Math.ceil(SW / 22) + 1 }).map((_, i) => (
              <Path key={i} d={`M ${i*22-4} 34 L ${i*22+7} 40 L ${i*22+18} 34`}
                fill="none" stroke={C.goldDim} strokeWidth="1" />
            ))}
            <Line x1="0" y1="34" x2={SW} y2="34" stroke={C.goldDim} strokeWidth="0.6" />
            {/* Bottom border */}
            {Array.from({ length: Math.ceil(SW / 22) + 1 }).map((_, i) => (
              <Path key={`b${i}`} d={`M ${i*22-4} ${SH-34} L ${i*22+7} ${SH-40} L ${i*22+18} ${SH-34}`}
                fill="none" stroke={C.goldDim} strokeWidth="1" />
            ))}
            <Line x1="0" y1={SH-34} x2={SW} y2={SH-34} stroke={C.goldDim} strokeWidth="0.6" />
          </Svg>
        </View>

        {/* ═══════════════════════════════════════════
            PHASE 1 — Configuring
        ═══════════════════════════════════════════ */}
        <Animated.View style={[p1Style, {
          position: 'absolute', width: SW, height: SH,
          alignItems: 'center', justifyContent: 'center', gap: 0,
        }]}>

          {/* Spinner ring */}
          <Animated.View style={[spinnerStyle, { marginBottom: 28 }]}>
            <Svg width={110} height={110} viewBox="-55 -55 110 110">
              {/* Spinning arc (partial circle gives spinner feel) */}
              <Circle cx="0" cy="0" r="44"
                fill="none" stroke={C.goldFaint} strokeWidth="4" />
              <Circle cx="0" cy="0" r="44"
                fill="none" stroke={C.gold} strokeWidth="4"
                strokeDasharray="80 200"
                strokeLinecap="round"
              />
              {/* 8 spoke dots */}
              {Array.from({ length: 8 }).map((_, i) => {
                const ang = (i * 45) * Math.PI / 180;
                return (
                  <Circle key={i}
                    cx={Math.cos(ang) * 44}
                    cy={Math.sin(ang) * 44}
                    r={i % 2 === 0 ? 3 : 1.8}
                    fill={i % 2 === 0 ? C.goldLight : C.goldDim}
                  />
                );
              })}
              {/* Center lotus */}
              {Array.from({ length: 6 }).map((_, i) => (
                <G key={i} transform={`rotate(${i * 60})`}>
                  <Path d={petalPath(8, 22, 5)} fill={C.saffron} opacity={0.7} />
                </G>
              ))}
              <Circle cx="0" cy="0" r="7" fill={C.goldLight} opacity={0.9} />
            </Svg>
          </Animated.View>

          {/* Village name being configured */}
          <Text style={{
            fontSize: 26, fontFamily: 'Poppins_700Bold',
            color: C.cream, textAlign: 'center',
            textShadowColor: 'rgba(212,175,55,0.4)',
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 10,
          }}>
            {villageName} ग्रामपंचायत
          </Text>

          {/* "Configuring..." with animated dots */}
          <View style={{
            flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 10,
          }}>
            <Text style={{
              fontSize: 14, fontFamily: 'Poppins_400Regular',
              color: C.gold, opacity: 0.8,
            }}>
              कॉन्फिगर करत आहोत
            </Text>
            {[dot1Style, dot2Style, dot3Style].map((ds, i) => (
              <Animated.Text key={i} style={[ds, {
                fontSize: 18, color: C.gold, fontFamily: 'Poppins_700Bold',
                lineHeight: 22,
              }]}>
                .
              </Animated.Text>
            ))}
          </View>
          <Text style={{
            fontSize: 12, fontFamily: 'Poppins_400Regular',
            color: 'rgba(212,175,55,0.5)', marginTop: 4,
          }}>
            Configuring your village app
          </Text>

          {/* Progress bar */}
          <View style={{
            marginTop: 36, width: SW * 0.58, height: 4,
            backgroundColor: 'rgba(212,175,55,0.12)',
            borderRadius: 2, overflow: 'hidden',
          }}>
            <Animated.View style={[progressStyle, {
              height: '100%', borderRadius: 2,
              backgroundColor: C.gold, opacity: 0.8,
            }]} />
          </View>

          {/* Step hints */}
          <View style={{ marginTop: 20, gap: 8, alignItems: 'flex-start', width: SW * 0.7 }}>
            {[
              { icon: 'map-outline',           text: `${villageName_en} ची माहिती लोड करत आहोत` },
              { icon: 'document-text-outline', text: 'सेवा यादी तयार करत आहोत'                  },
              { icon: 'notifications-outline', text: 'सूचना सेट करत आहोत'                        },
            ].map((s, i) => (
              <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name={s.icon as any} size={13} color="rgba(212,175,55,0.55)" />
                <Text style={{
                  fontSize: 12, fontFamily: 'Poppins_400Regular',
                  color: 'rgba(212,175,55,0.55)',
                }}>
                  {s.text}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* ═══════════════════════════════════════════
            PHASE 2 — Welcome Banner
        ═══════════════════════════════════════════ */}
        <Animated.View style={[p2Style, {
          position: 'absolute', width: SW, height: SH,
          alignItems: 'center', justifyContent: 'center',
        }]}>

          {/* Expanding rings */}
          <Animated.View style={[ringsStyle, {
            position: 'absolute',
            alignItems: 'center', justifyContent: 'center',
          }]}>
            {[270, 340, 410].map((sz, i) => (
              <View key={i} style={{
                position: 'absolute', width: sz, height: sz,
                borderRadius: sz / 2, borderWidth: 1,
                borderColor: `rgba(212,175,55,${0.12 - i * 0.03})`,
              }} />
            ))}
          </Animated.View>

          {/* Village emblem with spinning petals */}
          <Animated.View style={[emblemStyle, { alignItems: 'center', justifyContent: 'center' }]}>

            {/* Spinning lotus ring */}
            <Animated.View style={[petalStyle, {
              position: 'absolute',
              width: EMB * 2, height: EMB * 2,
            }]} pointerEvents="none">
              <Svg width={EMB * 2} height={EMB * 2}
                viewBox={`${-EMB} ${-EMB} ${EMB * 2} ${EMB * 2}`}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <G key={i} transform={`rotate(${i * 30})`}>
                    <Path d={petalPath(46, 64, 9)} fill={C.saffron} opacity={0.4} />
                  </G>
                ))}
                {Array.from({ length: 12 }).map((_, i) => (
                  <G key={i} transform={`rotate(${15 + i * 30})`}>
                    <Path d={petalPath(46, 58, 6.5)} fill={C.gold} opacity={0.35} />
                  </G>
                ))}
                <Circle cx="0" cy="0" r="68" fill="none" stroke={C.goldDim} strokeWidth="1.5" />
                {Array.from({ length: 24 }).map((_, i) => {
                  const ang = (i * 15) * Math.PI / 180;
                  return (
                    <Circle key={i}
                      cx={Math.cos(ang) * 68}
                      cy={Math.sin(ang) * 68}
                      r={i % 3 === 0 ? 2.2 : 1.2}
                      fill={i % 3 === 0 ? C.gold : C.goldDim}
                    />
                  );
                })}
              </Svg>
            </Animated.View>

            {/* Center emblem circle */}
            <View style={{
              width: 88, height: 88, borderRadius: 44,
              backgroundColor: 'rgba(212,175,55,0.1)',
              borderWidth: 2.5, borderColor: C.gold,
              alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
            }}>
              <LinearGradient
                colors={['rgba(212,175,55,0.25)', 'rgba(16,56,0,0.8)']}
                style={{ position: 'absolute', inset: 0, borderRadius: 44 }}
              />
              <Ionicons name="leaf" size={36} color={C.goldLight} />
            </View>
          </Animated.View>

          {/* Welcome tag */}
          <Animated.View style={[subStyle, { marginTop: 112, alignItems: 'center' }]}>
            <View style={{
              flexDirection: 'row', alignItems: 'center', gap: 8,
              backgroundColor: 'rgba(212,175,55,0.1)',
              borderRadius: 20, paddingHorizontal: 18, paddingVertical: 6,
              borderWidth: 1, borderColor: C.goldDim,
            }}>
              <Ionicons name="checkmark-circle" size={14} color={C.gold} />
              <Text style={{
                fontSize: 12, fontFamily: 'Poppins_500Medium',
                color: C.gold, letterSpacing: 1.5,
              }}>
                सेटअप पूर्ण  ·  Setup Complete
              </Text>
            </View>
          </Animated.View>

          {/* Village name */}
          <Animated.View style={[titleStyle, { alignItems: 'center', marginTop: 16 }]}>
            <Text style={{
              fontSize: 46, fontFamily: 'Poppins_800ExtraBold',
              color: C.cream, textAlign: 'center',
              textShadowColor: 'rgba(212,175,55,0.6)',
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: 20,
              lineHeight: 54,
            }}>
              {villageName}
            </Text>
            <Text style={{
              fontSize: 20, fontFamily: 'Poppins_700Bold',
              color: C.gold, letterSpacing: 1.5, marginTop: 2,
            }}>
              ग्रामपंचायत
            </Text>
            <Text style={{
              fontSize: 13, fontFamily: 'Poppins_400Regular',
              color: 'rgba(255,248,220,0.45)', letterSpacing: 0.8, marginTop: 4,
            }}>
              {villageName_en} Gram Panchayat
            </Text>
          </Animated.View>

          {/* Divider */}
          <Animated.View style={[subStyle, {
            flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 22,
          }]}>
            <View style={{ width: 36, height: 1, backgroundColor: C.goldDim }} />
            <View style={{
              width: 8, height: 8, borderRadius: 1,
              backgroundColor: C.saffron, transform: [{ rotate: '45deg' }],
            }} />
            <View style={{ width: 36, height: 1, backgroundColor: C.goldDim }} />
          </Animated.View>

          {/* Taluka / District */}
          <Animated.View style={[subStyle, { alignItems: 'center', marginTop: 14 }]}>
            <Text style={{
              fontSize: 14, fontFamily: 'Poppins_500Medium',
              color: C.gold, opacity: 0.75, letterSpacing: 0.5,
            }}>
              {taluka} तालुका · {district} जिल्हा
            </Text>
          </Animated.View>

          {/* आपले स्वागत */}
          <Animated.View style={[subStyle, { marginTop: 16 }]}>
            <Text style={{
              fontSize: 20, fontFamily: 'Poppins_700Bold',
              color: 'rgba(255,248,220,0.8)',
              textShadowColor: 'rgba(212,175,55,0.3)',
              textShadowOffset: { width: 0, height: 0 },
              textShadowRadius: 8,
            }}>
              आपले स्वागत आहे !
            </Text>
          </Animated.View>

        </Animated.View>

        {/* Bottom badge (always visible) */}
        <View style={{
          position: 'absolute', bottom: 50, alignSelf: 'center',
          flexDirection: 'row', alignItems: 'center', gap: 7,
          backgroundColor: 'rgba(212,175,55,0.08)',
          borderRadius: 20, paddingHorizontal: 16, paddingVertical: 7,
          borderWidth: 1, borderColor: 'rgba(212,175,55,0.22)',
        }}>
          <Ionicons name="shield-checkmark" size={12} color={C.gold} />
          <Text style={{
            fontSize: 11, fontFamily: 'Poppins_500Medium',
            color: C.gold, letterSpacing: 0.5,
          }}>
            🇮🇳  Made in India  ·  भारतात बनवले
          </Text>
        </View>

      </LinearGradient>
    </Animated.View>
  );
};
