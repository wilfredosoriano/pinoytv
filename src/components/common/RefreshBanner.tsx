import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { colors } from '@/theme/theme';

interface RefreshBannerProps {
  visible: boolean;
  label?: string;
  topOffset?: number;
}

// Comfortably off-screen regardless of device safe-area inset or the pill's own height.
const HIDDEN_Y = -150;

export function RefreshBanner({ visible, label = 'Refreshing...', topOffset = 0 }: RefreshBannerProps) {
  const translateY = useSharedValue(HIDDEN_Y);

  useEffect(() => {
    translateY.value = withTiming(visible ? topOffset : HIDDEN_Y, {
      duration: 280,
      easing: Easing.out(Easing.cubic),
    });
  }, [visible, topOffset, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View
      style={[
        { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50, alignItems: 'center', pointerEvents: 'none' },
        animatedStyle,
      ]}
    >
      <View className="flex-row items-center gap-2 bg-surface rounded-full px-4 py-2 mt-2">
        <ActivityIndicator size="small" color={colors.primary} />
        <Text className="text-textPrimary text-caption font-medium">{label}</Text>
      </View>
    </Animated.View>
  );
}
