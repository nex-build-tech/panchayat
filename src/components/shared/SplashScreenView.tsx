import React, { useEffect } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, G, Defs, RadialGradient as SvgRadialGradient, Stop } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const { width: SW, height: SH } = Dimensions.get('window');

const C = {
  saffron:   '#FF9933',
  gold:      '#D4AF37',
  goldLight: '#FFD966',
  goldDim:   'rgba(212,175,55,0.45)',
  cream:     '#FFF8DC',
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

interface Props { onFinish: () => void; }

export const SplashScreenView: React.FC<Props> = ({ onFinish }) => {
  const emblemOpacity = useSharedValue(0);
  const emblemScale   = useSharedValue(0.55);
  const textOpacity   = useSharedValue(0);
  const textY         = useSharedValue(18);
  const lineScale     = useSharedValue(0);
  const subOpacity    = useSharedValue(0);
  const badgeOpacity  = useSharedValue(0);
  const overlayOp     = useSharedValue(1);

  useEffect(() => {
    // Emblem fades + scales in
    emblemOpacity.value = withTiming(1, { duration: 650 });
    emblemScale.value   = withSpring(1, { damping: 13, stiffness: 85 });

    // Title slides up
    textOpacity.value = withDelay(420, withTiming(1, { duration: 500 }));
    textY.value       = withDelay(420, withSpring(0, { damping: 16, stiffness: 160 }));

    // Divider expands
    lineScale.value = withDelay(650,
      withTiming(1, { duration: 550, easing: Easing.out(Easing.cubic) }),
    );

    // Tagline + badge fade in
    subOpacity.value   = withDelay(850,  withTiming(1, { duration: 450 }));
    badgeOpacity.value = withDelay(1050, withTiming(1, { duration: 450 }));

    // Fade out and call onFinish
    overlayOp.value = withDelay(
      2600,
      withTiming(0, { duration: 700, easing: Easing.out(Easing.quad) }, () => {
        runOnJS(onFinish)();
      }),
    );
  }, []);

  const emblemStyle  = useAnimatedStyle(() => ({
    opacity:   emblemOpacity.value,
    transform: [{ scale: emblemScale.value }],
  }));
  const textStyle    = useAnimatedStyle(() => ({
    opacity:   textOpacity.value,
    transform: [{ translateY: textY.value }],
  }));
  const lineStyle    = useAnimatedStyle(() => ({
    transform: [{ scaleX: lineScale.value }],
  }));
  const subStyle     = useAnimatedStyle(() => ({ opacity: subOpacity.value }));
  const badgeStyle   = useAnimatedStyle(() => ({ opacity: badgeOpacity.value }));
  const overlayStyle = useAnimatedStyle(() => ({ opacity: overlayOp.value }));

  const R = 96; // emblem half-size

  return (
    <Animated.View style={[overlayStyle, {
      position: 'absolute', top: 0, left: 0, width: SW, height: SH, zIndex: 999,
    }]}>
      <LinearGradient
        colors={['#080020', '#14004a', '#1c0060']}
        locations={[0, 0.52, 1]}
        style={{ flex: 1, alignItems: 'center' }}
      >
        {/* Soft radial warm glow — gives the canvas/depth feel */}
        <View
          style={{ position: 'absolute', top: SH * 0.14, alignSelf: 'center' }}
          pointerEvents="none"
        >
          <Svg width={SW * 1.1} height={SW * 1.1}>
            <Defs>
              <SvgRadialGradient id="bg_glow" cx="50%" cy="50%" r="50%">
                <Stop offset="0%"   stopColor="#D4AF37" stopOpacity="0.13" />
                <Stop offset="45%"  stopColor="#FF9933" stopOpacity="0.05" />
                <Stop offset="100%" stopColor="#000000" stopOpacity="0"    />
              </SvgRadialGradient>
            </Defs>
            <Circle cx={SW * 0.55} cy={SW * 0.55} r={SW * 0.55} fill="url(#bg_glow)" />
          </Svg>
        </View>

        {/* ── Lotus emblem ── */}
        <Animated.View style={[emblemStyle, {
          marginTop: SH * 0.24,
          alignItems: 'center',
          justifyContent: 'center',
        }]}>
          <Svg
            width={R * 2 + 24}
            height={R * 2 + 24}
            viewBox={`${-(R + 12)} ${-(R + 12)} ${(R + 12) * 2} ${(R + 12) * 2}`}
          >
            {/* Outer ring */}
            <Circle cx="0" cy="0" r={R + 4} fill="none" stroke={C.goldDim} strokeWidth="0.8" />
            <Circle cx="0" cy="0" r={R}     fill="none" stroke={C.gold}    strokeWidth="1.2" opacity={0.45} />

            {/* 8 outer petals — saffron */}
            {Array.from({ length: 8 }).map((_, i) => (
              <G key={`a${i}`} transform={`rotate(${i * 45})`}>
                <Path d={petalPath(30, R - 4, 14)} fill={C.saffron} opacity={0.88} />
              </G>
            ))}

            {/* 8 inner petals — gold (offset 22.5°) */}
            {Array.from({ length: 8 }).map((_, i) => (
              <G key={`b${i}`} transform={`rotate(${22.5 + i * 45})`}>
                <Path d={petalPath(22, 55, 9)} fill={C.gold} opacity={0.72} />
              </G>
            ))}

            {/* Center */}
            <Circle cx="0" cy="0" r="20" fill={C.gold}      opacity={0.18} />
            <Circle cx="0" cy="0" r="13" fill={C.goldLight}  opacity={0.85} />
            <Circle cx="0" cy="0" r="6"  fill={C.cream}      opacity={1}    />
          </Svg>
        </Animated.View>

        {/* ── App title ── */}
        <Animated.View style={[textStyle, { alignItems: 'center', marginTop: 28 }]}>
          <Text style={{
            fontSize: 30,
            fontFamily: 'Poppins_800ExtraBold',
            color: C.cream,
            letterSpacing: 0.4,
            textShadowColor: 'rgba(212,175,55,0.45)',
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 16,
          }}>
            स्मार्ट ग्रामपंचायत
          </Text>
          <Text style={{
            fontSize: 11,
            fontFamily: 'Poppins_500Medium',
            color: C.gold,
            letterSpacing: 5,
            marginTop: 5,
            textTransform: 'uppercase',
          }}>
            Smart Gram Panchayat
          </Text>
        </Animated.View>

        {/* ── Gold divider ── */}
        <Animated.View style={[lineStyle, {
          marginTop: 22,
          width: SW * 0.55,
          height: 1,
          backgroundColor: C.goldDim,
        }]} />

        {/* ── Tagline ── */}
        <Animated.View style={[subStyle, { marginTop: 14 }]}>
          <Text style={{
            fontSize: 12,
            fontFamily: 'Poppins_400Regular',
            color: 'rgba(255,215,0,0.48)',
            letterSpacing: 1.2,
            textAlign: 'center',
          }}>
            डिजिटल सेवा  ·  Digital Governance
          </Text>
        </Animated.View>

        {/* ── Government badge — pinned to bottom ── */}
        <Animated.View style={[badgeStyle, {
          position: 'absolute',
          bottom: 52,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 7,
          backgroundColor: 'rgba(212,175,55,0.09)',
          borderRadius: 24,
          paddingHorizontal: 18,
          paddingVertical: 9,
          borderWidth: 1,
          borderColor: 'rgba(212,175,55,0.22)',
        }]}>
          <Ionicons name="shield-checkmark" size={12} color={C.gold} />
          <Text style={{
            fontSize: 11,
            fontFamily: 'Poppins_500Medium',
            color: C.gold,
            letterSpacing: 0.5,
          }}>
            🇮🇳  Made in India  ·  भारतात बनवले
          </Text>
        </Animated.View>
      </LinearGradient>
    </Animated.View>
  );
};
