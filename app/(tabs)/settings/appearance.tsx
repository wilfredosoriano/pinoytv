import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { colors } from '@/theme/theme';

export default function AppearanceScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Appearance</Text>
      </View>

      <SettingsSection title="Theme">
        <View className="flex-row items-center gap-3 px-4 py-3">
          <Icon name="moon" size={20} color={colors.primary} />
          <Text className="flex-1 text-textPrimary text-body">Dark</Text>
          <Icon name="checkmark" size={18} color={colors.primary} />
        </View>
      </SettingsSection>

      <Text className="text-textMuted text-subtitle px-4">
        Pinoy TV is designed exclusively for dark mode to match the in-app viewing experience.
      </Text>
    </View>
  );
}
