import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { useSettingsStore } from '@/store/useSettingsStore';
import { colors } from '@/theme/theme';

export default function PlaybackScreen() {
  const insets = useSafeAreaInsets();
  const { settings, update } = useSettingsStore();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Playback</Text>
      </View>

      <SettingsSection title="Playback">
        <SettingsRow
          icon="play-circle"
          label="Autoplay on open"
          toggleValue={settings.playbackAutoplay}
          onToggle={(value) => update('playbackAutoplay', value)}
        />
      </SettingsSection>
    </View>
  );
}
