import { Linking, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import Constants from 'expo-constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SettingsSection } from '@/components/settings/SettingsSection';
import { SettingsRow } from '@/components/settings/SettingsRow';
import { useSettingsStore } from '@/store/useSettingsStore';
import { useValidateStreams } from '@/hooks/useStreamValidation';
import { GITHUB_RELEASES_URL } from '@/services/notificationChecks';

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
          <SettingsRow icon="play-circle" label="Playback" onPress={() => router.push('/(tabs)/settings/playback')} />
          <SettingsRow
            icon="speedometer"
            label="Data Saver"
            value={settings.dataSaverEnabled ? 'On' : 'Off'}
            onPress={() => router.push('/(tabs)/settings/data-saver')}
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
          <SettingsRow
            icon="notifications"
            label="Live Notifications"
            toggleValue={settings.liveNotificationsEnabled}
            onToggle={(value) => update('liveNotificationsEnabled', value)}
          />
        </SettingsSection>

        <SettingsSection title="About">
          <SettingsRow icon="information-circle" label="About Pinoy TV" onPress={() => router.push('/(tabs)/settings/about')} />
          <SettingsRow icon="document-text" label="Disclaimer" onPress={() => router.push('/(tabs)/settings/disclaimer')} />
          <SettingsRow icon="pricetag" label="Version" value={Constants.expoConfig?.version ?? '1.0.0'} />
          <SettingsRow
            icon="download-outline"
            label="Download Latest Version"
            onPress={() => Linking.openURL(GITHUB_RELEASES_URL)}
          />
        </SettingsSection>
      </ScrollView>
    </View>
  );
}
