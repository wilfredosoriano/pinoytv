import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ChannelLogo } from './ChannelLogo';
import { LiveBadge } from '@/components/layout/LiveBadge';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { Channel } from '@/types/channel';

interface ChannelListItemProps {
  channel: Channel;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function ChannelListItem({ channel, isFavorite, onToggleFavorite }: ChannelListItemProps) {
  return (
    <Pressable
      onPress={() => router.push(`/channel/${channel.id}`)}
      className="flex-row items-center gap-3 px-4 py-3 active:opacity-70"
    >
      <ChannelLogo logoUrl={channel.logoUrl} />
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
      {channel.isLive ? <LiveBadge size="sm" /> : null}
      {isFavorite !== undefined ? (
        onToggleFavorite ? (
          <Pressable onPress={onToggleFavorite} hitSlop={8} className="pl-1">
            <Icon
              name={isFavorite ? 'star' : 'star-outline'}
              size={20}
              color={isFavorite ? colors.primary : colors.textMuted}
            />
          </Pressable>
        ) : (
          <View className="pl-1">
            <Icon name={isFavorite ? 'star' : 'star-outline'} size={20} color={isFavorite ? colors.primary : colors.textMuted} />
          </View>
        )
      ) : null}
    </Pressable>
  );
}
