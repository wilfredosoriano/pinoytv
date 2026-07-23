import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ChannelLogo } from './ChannelLogo';
import { useNavigateOnce } from '@/hooks/useNavigateOnce';
import type { Channel } from '@/types/channel';

interface RecentlyWatchedCardProps {
  channel: Channel;
}

export function RecentlyWatchedCard({ channel }: RecentlyWatchedCardProps) {
  const navigateOnce = useNavigateOnce();

  return (
    <Pressable
      onPress={() => navigateOnce(() => router.push(`/player/${channel.id}`))}
      className="flex-row items-center gap-3 bg-surface rounded-md p-3 active:opacity-80"
      style={{ width: 220 }}
    >
      <ChannelLogo logoUrl={channel.logoUrl} size={44} />
      <View className="flex-1">
        <Text className="text-textPrimary text-body font-medium" numberOfLines={1}>
          {channel.name}
        </Text>
        <Text className="text-textSecondary text-subtitle" numberOfLines={1}>
          Live Broadcast
        </Text>
      </View>
    </Pressable>
  );
}
