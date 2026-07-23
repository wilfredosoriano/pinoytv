import { Pressable, Text, View } from 'react-native';
import { ChannelLogo } from '@/components/channel/ChannelLogo';
import { LiveBadge } from '@/components/layout/LiveBadge';
import type { Channel } from '@/types/channel';

interface UpNextChannelRowProps {
  channel: Channel;
  onPress: () => void;
}

export function UpNextChannelRow({ channel, onPress }: UpNextChannelRowProps) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3 px-4 py-3 active:opacity-70">
      <ChannelLogo logoUrl={channel.logoUrl} size={56} radius={10} />
      <View className="flex-1">
        <Text className="text-textPrimary text-body font-medium" numberOfLines={1}>
          {channel.name}
        </Text>
        {channel.network ? (
          <Text className="text-textSecondary text-subtitle" numberOfLines={1}>
            {channel.network}
          </Text>
        ) : null}
      </View>
      <LiveBadge size="sm" />
    </Pressable>
  );
}
