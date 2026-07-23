import { useEffect } from 'react';
import { ActivityIndicator, Text, View, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { PinoyTvLogo } from '@/components/common/PinoyTvLogo';
import { SkylineSilhouette } from '@/components/common/SkylineSilhouette';
import { useBootstrap } from '@/hooks/useBootstrap';
import { colors } from '@/theme/theme';

export default function SplashScreen() {
  const { width } = useWindowDimensions();
  const { isSuccess, isError } = useBootstrap();

  useEffect(() => {
    if (isSuccess || isError) {
      router.replace('/(tabs)/home');
    }
  }, [isSuccess, isError]);

  return (
    <View className="flex-1 bg-bg items-center justify-between">
      <View className="flex-1 items-center justify-center gap-4">
        <PinoyTvLogo size={110} />
        <View className="items-center gap-1">
          <Text className="text-3xl font-bold">
            <Text className="text-textPrimary">Pinoy </Text>
            <Text className="text-primary">TV</Text>
          </Text>
          <Text className="text-textSecondary text-sm">Live TV. Filipino. Para sa atin.</Text>
        </View>
      </View>

      <View className="w-full items-center">
        <View className="items-center gap-3 mb-8">
          <ActivityIndicator size="small" color={colors.primary} />
          <Text className="text-textMuted text-xs">Loading channels...</Text>
        </View>
        <SkylineSilhouette width={width} />
      </View>
    </View>
  );
}
