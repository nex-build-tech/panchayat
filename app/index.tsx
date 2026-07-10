import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { useAuthStore } from '@store/authStore';
import { SplashScreenView } from '@components/shared/SplashScreenView';
import { VillageBannerView } from '@components/shared/VillageBannerView';
import { getVillageEnglish } from '@constants/villages';

export default function Index() {
  const { isAuthenticated, user, setAuthenticated } = useAuthStore();

  // Wait for Zustand to rehydrate from AsyncStorage before routing
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHydrated(true), 150);
    return () => clearTimeout(t);
  }, []);

  if (!hydrated) {
    return <View style={{ flex: 1, backgroundColor: '#040e00' }} />;
  }

  // ── Has user data (registered) → Village splash → Dashboard ──────────────
  // Covers both "already logged in" and "returning logged-out user".
  // No separate login screen — the app auto-authenticates returning users.
  if (user) {
    return (
      <View style={{ flex: 1, backgroundColor: '#040e00' }}>
        <VillageBannerView
          villageName={user.village}
          villageName_en={getVillageEnglish(user.village)}
          taluka={user.taluka}
          district={user.district}
          showConfiguring={false}
          onFinish={() => {
            if (!isAuthenticated) setAuthenticated();
            router.replace('/(tabs)');
          }}
        />
      </View>
    );
  }

  // ── New user (never registered) → Brand splash → Registration ────────────
  return (
    <View style={{ flex: 1, backgroundColor: '#05001a' }}>
      <SplashScreenView
        onFinish={() => router.replace('/(auth)/signup')}
      />
    </View>
  );
}
