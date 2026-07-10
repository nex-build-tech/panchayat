import { Stack } from 'expo-router';

export default function ModalsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_bottom' }}>
      <Stack.Screen name="payments"          options={{ presentation: 'modal' }} />
      <Stack.Screen name="gram-sabha"        options={{ presentation: 'modal' }} />
      <Stack.Screen name="schemes"           options={{ presentation: 'modal' }} />
      <Stack.Screen name="ai-assistant"      options={{ presentation: 'modal' }} />
      <Stack.Screen name="emergency"         options={{ presentation: 'modal' }} />
      <Stack.Screen name="directory"         options={{ presentation: 'modal' }} />
      <Stack.Screen name="notifications"     options={{ presentation: 'modal' }} />
      <Stack.Screen name="new-complaint"     options={{ presentation: 'modal' }} />
      <Stack.Screen name="edit-profile"      options={{ presentation: 'modal' }} />
      <Stack.Screen name="my-documents"      options={{ presentation: 'modal' }} />
      <Stack.Screen name="notice/[id]"      options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="complaint/[id]"   options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="service/[id]"     options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="scheme/[id]"      options={{ animation: 'slide_from_right' }} />
      <Stack.Screen name="document/[id]"    options={{ animation: 'slide_from_right' }} />
    </Stack>
  );
}
