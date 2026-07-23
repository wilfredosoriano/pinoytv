import { Stack } from 'expo-router';
import { colors } from '@/theme/theme';

export default function SettingsStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="appearance" />
      <Stack.Screen name="playback" />
      <Stack.Screen name="data-saver" />
      <Stack.Screen name="parental-control" />
      <Stack.Screen name="about" />
      <Stack.Screen name="disclaimer" />
    </Stack>
  );
}
