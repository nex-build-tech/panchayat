import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="signup" options={{ animation: 'fade', gestureEnabled: false }} />
      {/* Legacy screens kept for reference but not in primary flow */}
      <Stack.Screen name="onboarding" />
      <Stack.Screen name="login" />
      <Stack.Screen name="verify-otp" />
      <Stack.Screen name="setup-profile" />
      <Stack.Screen name="language" />
    </Stack>
  );
}
