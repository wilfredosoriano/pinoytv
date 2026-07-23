import { ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useValidateStreams } from '@/hooks/useStreamValidation';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { settings, update } = useSettingsStore();
  const validateStreams = useValidateStreams();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="px-4 py-3">
        <Text className="text-textPrimary text-screenTitle font-bold">Settings</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <SettingsSection title="App">
          <SettingsRow icon="moon" label="Appearance" value="Dark" onPress={() => router.push('/(tabs)/settings/appearance')} />
          <SettingsRow icon="play-circle" label="Playback" onPress={() => router.push('/(tabs)/settings/playback')} />
          <SettingsRow
            icon="speedometer"
            label="Data Saver"
            value={settings.dataSaverEnabled ? 'On' : 'Off'}
            onPress={() => router.push('/(tabs)/settings/data-saver')}
          />
          <SettingsRow
            icon="shield-checkmark"
            label="Parental Control"
            value={settings.parentalControlEnabled ? 'On' : 'Off'}
            onPress={() => router.push('/(tabs)/settings/parental-control')}
          />
          <SettingsRow
            icon="refresh"
            label="Auto Check Streams"
            toggleValue={settings.autoCheckStreamsEnabled}
            onToggle={(value) => {
              update('autoCheckStreamsEnabled', value);
              if (value) validateStreams.mutate();
            }}
          />
        </SettingsSection>

        <SettingsSection title="About">
          <SettingsRow icon="information-circle" label="About Pinoy TV" onPress={() => router.push('/(tabs)/settings/about')} />
          <SettingsRow icon="document-text" label="Disclaimer" onPress={() => router.push('/(tabs)/settings/disclaimer')} />
          <SettingsRow icon="pricetag" label="Version" value="1.0.0" />
        </SettingsSection>
      </ScrollView>
    </View>
  );
}
