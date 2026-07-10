import React, { useState } from 'react';
import { View, Text, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, G } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@store/authStore';
import { Button } from '@components/ui/Button';
import { VillageBannerView } from '@components/shared/VillageBannerView';
import { getVillageEnglish } from '@constants/villages';

const { width: SW, height: SH } = Dimensions.get('window');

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

export default function LoginScreen() {
  const { user, setAuthenticated } = useAuthStore();
  const [showBanner, setShowBanner] = useState(false);

  const cardScale   = useSharedValue(0.88);
  const cardOpacity = useSharedValue(0);
  const btnScale    = useSharedValue(0);

  React.useEffect(() => {
    cardScale.value   = withSpring(1, { damping: 14, stiffness: 100 });
    cardOpacity.value = withTiming(1, { duration: 450 });
    btnScale.value    = withDelay(300, withSpring(1, { damping: 12, stiffness: 160 }));
  }, []);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cardScale.value }],
    opacity:   cardOpacity.value,
  }));
  const btnStyle = useAnimatedStyle(() => ({
    transform: [{ scale: btnScale.value }],
    opacity:   btnScale.value,
  }));

  const handleEnter = () => {
    setAuthenticated();
    setShowBanner(true);
  };

  const villageName = user?.village  ?? 'गाव';
  const villageEn   = getVillageEnglish(villageName);
  const taluka      = user?.taluka   ?? '';
  const district    = user?.district ?? '';
  const userName    = user?.name     ?? 'नागरिक';
  const firstLetter = userName.charAt(0).toUpperCase();

  return (
    <View style={{ flex: 1, backgroundColor: '#05001a' }}>
      <LinearGradient
        colors={['#05001a', '#16004a', '#200060']}
        locations={[0, 0.55, 1]}
        style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}
      >
        {/* Background mandala decoration */}
        <View style={{ position: 'absolute' }} pointerEvents="none">
          <Svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
            <Circle cx={SW / 2} cy={SH / 2} r="200"
              fill="none" stroke="rgba(212,175,55,0.07)" strokeWidth="1.5" />
            <Circle cx={SW / 2} cy={SH / 2} r="155"
              fill="none" stroke="rgba(212,175,55,0.05)" strokeWidth="1" />
            {Array.from({ length: 12 }).map((_, i) => (
              <G key={`p${i}`} transform={`translate(${SW / 2}, ${SH / 2}) rotate(${i * 30})`}>
                <Path d={petalPath(90, 150, 18)} fill="#FF9933" opacity={0.05} />
              </G>
            ))}
            {Array.from({ length: 12 }).map((_, i) => (
              <G key={`q${i}`} transform={`translate(${SW / 2}, ${SH / 2}) rotate(${15 + i * 30})`}>
                <Path d={petalPath(90, 130, 12)} fill="#D4AF37" opacity={0.04} />
              </G>
            ))}
            {[
              [0.08, 0.06], [0.92, 0.06], [0.08, 0.94], [0.92, 0.94],
              [0.5, 0.04], [0.18, 0.14], [0.82, 0.14],
            ].map(([fx, fy], i) => (
              <Circle key={`d${i}`} cx={fx * SW} cy={fy * SH}
                r={1.5} fill="rgba(255,248,220,0.35)" />
            ))}
          </Svg>
        </View>

        {/* Welcome card */}
        <Animated.View style={[cardStyle, {
          alignItems: 'center',
          width: SW * 0.88,
          backgroundColor: 'rgba(255,255,255,0.05)',
          borderRadius: 28,
          borderWidth: 1.5,
          borderColor: 'rgba(212,175,55,0.3)',
          paddingHorizontal: 28,
          paddingVertical: 36,
        }]}>
          <LinearGradient
            colors={['rgba(212,175,55,0.12)', 'rgba(0,0,0,0)']}
            style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: 120, borderRadius: 28,
            }}
          />

          {/* Avatar */}
          <View style={{
            width: 84, height: 84, borderRadius: 42,
            backgroundColor: 'rgba(212,175,55,0.15)',
            borderWidth: 2.5, borderColor: 'rgba(212,175,55,0.55)',
            alignItems: 'center', justifyContent: 'center',
            marginBottom: 18,
          }}>
            <Text style={{ fontSize: 32, fontFamily: 'Poppins_700Bold', color: '#D4AF37' }}>
              {firstLetter}
            </Text>
          </View>

          <Text style={{
            fontSize: 14, fontFamily: 'Poppins_400Regular',
            color: 'rgba(255,248,220,0.6)', letterSpacing: 0.5, marginBottom: 4,
          }}>
            नमस्कार 🙏
          </Text>

          <Text style={{
            fontSize: 26, fontFamily: 'Poppins_700Bold',
            color: '#FFF8DC', textAlign: 'center',
            textShadowColor: 'rgba(212,175,55,0.4)',
            textShadowOffset: { width: 0, height: 0 },
            textShadowRadius: 12,
          }}>
            {userName}
          </Text>

          {/* Village tag */}
          <View style={{
            flexDirection: 'row', alignItems: 'center', gap: 6,
            marginTop: 12, marginBottom: 28,
            backgroundColor: 'rgba(212,175,55,0.1)',
            borderRadius: 20, paddingHorizontal: 16, paddingVertical: 7,
            borderWidth: 1, borderColor: 'rgba(212,175,55,0.3)',
          }}>
            <Ionicons name="location" size={13} color="#D4AF37" />
            <Text style={{
              fontSize: 13, fontFamily: 'Poppins_500Medium',
              color: '#D4AF37', letterSpacing: 0.3,
            }}>
              {villageName} · {taluka} · {district}
            </Text>
          </View>

          {/* Enter button */}
          <Animated.View style={[btnStyle, { width: '100%' }]}>
            <Button
              label="आत प्रवेश करा — Enter"
              variant="primary"
              gradient
              size="lg"
              fullWidth
              onPress={handleEnter}
            />
          </Animated.View>

          <Text style={{
            fontSize: 11, fontFamily: 'Poppins_400Regular',
            color: 'rgba(212,175,55,0.4)',
            marginTop: 16, textAlign: 'center', letterSpacing: 0.5,
          }}>
            {villageEn} Gram Panchayat  ·  महाराष्ट्र शासन
          </Text>
        </Animated.View>

        {/* App brand at bottom */}
        <View style={{
          position: 'absolute', bottom: 44,
          flexDirection: 'row', alignItems: 'center', gap: 7,
        }}>
          <Ionicons name="leaf" size={13} color="rgba(212,175,55,0.4)" />
          <Text style={{
            fontSize: 11, fontFamily: 'Poppins_400Regular',
            color: 'rgba(212,175,55,0.4)', letterSpacing: 1.5,
          }}>
            SMART GRAM PANCHAYAT
          </Text>
        </View>
      </LinearGradient>

      {/* Village splash after tapping Enter */}
      {showBanner && (
        <VillageBannerView
          villageName={villageName}
          villageName_en={villageEn}
          taluka={taluka}
          district={district}
          showConfiguring={false}
          onFinish={() => router.replace('/(tabs)')}
        />
      )}
    </View>
  );
}
