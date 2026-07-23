import { Text, View } from 'react-native';

interface LiveBadgeProps {
  size?: 'sm' | 'md';
}

export function LiveBadge({ size = 'md' }: LiveBadgeProps) {
  const isSmall = size === 'sm';
  return (
    <View className={`bg-live rounded-sm ${isSmall ? 'px-1.5 py-0.5' : 'px-2 py-1'}`}>
      <Text className={`text-white font-bold uppercase ${isSmall ? 'text-[9px]' : 'text-badge'}`}>
        Live
      </Text>
    </View>
  );
}
