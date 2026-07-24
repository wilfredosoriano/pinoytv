import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import Constants from 'expo-constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PinoyTvLogo } from '@/components/common/PinoyTvLogo';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

export default function AboutScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">About Pinoy TV</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, alignItems: 'center', gap: 16 }}>
        <PinoyTvLogo size={72} />
        <Text className="text-textPrimary text-lg font-bold">Pinoy TV</Text>
        <Text className="text-textMuted text-subtitle">Version {Constants.expoConfig?.version ?? '1.0.0'}</Text>
        <Text className="text-textSecondary text-body text-center leading-5">
          Pinoy TV is a personal-use app for watching Philippine local TV channels, streaming
          publicly available channel sources indexed by the IPTV-org community project. It also
          lets you follow YouTube channels under Streams, showing their live broadcast in-app
          whenever they go live.
        </Text>
      </ScrollView>
    </View>
  );
}
