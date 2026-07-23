import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

export default function StreamsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="px-4 py-3">
        <Text className="text-textPrimary text-screenTitle font-bold">Streams</Text>
      </View>

      <View className="flex-1 items-center justify-center gap-3 px-8">
        <View className="w-16 h-16 rounded-full bg-surfaceAlt items-center justify-center">
          <Icon name="construct-outline" size={28} color={colors.textMuted} />
        </View>
        <Text className="text-textPrimary text-body font-semibold text-center">Coming Soon</Text>
        <Text className="text-textSecondary text-subtitle text-center">
          Watch YouTube and Facebook live streams from here - still in progress.
        </Text>
      </View>
    </View>
  );
}
