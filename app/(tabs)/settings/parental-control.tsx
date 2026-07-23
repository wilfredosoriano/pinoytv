import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { useSettingsStore } from '@/store/useSettingsStore';
import { colors } from '@/theme/theme';

export default function ParentalControlScreen() {
  const insets = useSafeAreaInsets();
  const { settings, update } = useSettingsStore();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Parental Control</Text>
      </View>

      <SettingsSection title="Parental Control">
        <SettingsRow
          icon="shield-checkmark"
          label="Parental Control"
          toggleValue={settings.parentalControlEnabled}
          onToggle={(value) => update('parentalControlEnabled', value)}
        />
      </SettingsSection>

      <Text className="text-textMuted text-subtitle px-4">
        Coming soon: PIN-protected access and content filtering by category.
      </Text>
    </View>
  );
}
