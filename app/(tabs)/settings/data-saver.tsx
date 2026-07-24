import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { useSettingsStore } from '@/store/useSettingsStore';
import { colors } from '@/theme/theme';

export default function DataSaverScreen() {
  const insets = useSafeAreaInsets();
  const { settings, update } = useSettingsStore();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Data Saver</Text>
      </View>

      <SettingsSection title="Data Saver">
        <SettingsRow
          icon="speedometer"
          label="Data Saver"
          toggleValue={settings.dataSaverEnabled}
          onToggle={(value) => update('dataSaverEnabled', value)}
        />
      </SettingsSection>

      <Text className="text-textMuted text-subtitle px-4">
        When on, the Home screen's featured carousel shows a static logo instead of an autoplaying
        muted video preview - saves mobile data and battery while browsing.
      </Text>
    </View>
  );
}
