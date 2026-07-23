import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

export default function DisclaimerScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Disclaimer</Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <Text className="text-textSecondary text-body leading-5">
          Pinoy TV does not host, store, or redistribute any video content. All channel streams are
          publicly available links indexed by the IPTV-org community project and played directly from
          their original broadcaster or distributor sources.
        </Text>
        <Text className="text-textSecondary text-body leading-5">
          This app is intended strictly for personal, non-commercial use. Stream availability and
          quality depend entirely on the original source and are outside this app's control.
        </Text>
        <Text className="text-textSecondary text-body leading-5">
          All channel names, logos, and trademarks belong to their respective owners.
        </Text>
      </ScrollView>
    </View>
  );
}
