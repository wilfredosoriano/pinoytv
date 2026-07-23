import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { ChannelLogo } from './ChannelLogo';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { Channel } from '@/types/channel';

interface FavoriteListItemProps {
  channel: Channel;
  onRemove: () => void;
  dragHandle?: React.ReactNode;
}

export function FavoriteListItem({ channel, onRemove, dragHandle }: FavoriteListItemProps) {
  return (
    <View className="flex-row items-center gap-3 px-4 bg-bg" style={{ height: 72 }}>
      {dragHandle}
      <Pressable
        onPress={() => router.push(`/channel/${channel.id}`)}
        className="flex-1 flex-row items-center gap-3"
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
      </Pressable>
      <Pressable onPress={onRemove} hitSlop={8}>
        <Icon name="star" size={20} color={colors.primary} />
      </Pressable>
    </View>
  );
}
