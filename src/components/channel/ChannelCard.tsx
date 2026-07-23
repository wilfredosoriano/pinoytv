import { Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { ChannelLogo } from './ChannelLogo';
import { LiveBadge } from '@/components/layout/LiveBadge';
import type { Channel } from '@/types/channel';

interface ChannelCardProps {
  channel: Channel;
}

export function ChannelCard({ channel }: ChannelCardProps) {
  return (
    <Pressable
      onPress={() => router.push(`/channel/${channel.id}`)}
      className="items-center gap-2 active:opacity-80"
      style={{ width: 76 }}
    >
      <ChannelLogo logoUrl={channel.logoUrl} size={64} radius={14} />
      <Text className="text-textPrimary text-caption text-center" numberOfLines={1}>
        {channel.name}
      </Text>
      {channel.isLive ? <LiveBadge size="sm" /> : null}
    </Pressable>
  );
}
