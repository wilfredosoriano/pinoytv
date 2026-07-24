import { useState } from 'react';
import { Alert, Image, Pressable, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { useYoutubeChannelSummary } from '@/hooks/useYoutubeChannelSummary';
import { formatCompactCount } from '@/lib/format';
import { isYouTubeChannelId } from '@/lib/youtube';
import { colors } from '@/theme/theme';
import type { CustomStream } from '@/types/customStream';

interface StreamListItemProps {
  stream: CustomStream;
  onPress: () => void;
  onEdit?: () => void;
  onRemove?: () => void;
}

export function StreamListItem({ stream, onPress, onEdit, onRemove }: StreamListItemProps) {
  const isChannelLookup = isYouTubeChannelId(stream.identifier);
  const { data: summary } = useYoutubeChannelSummary(isChannelLookup ? stream.identifier : undefined);
  const platformIconName = 'logo-youtube';
  const platformIconColor = '#FF0000';
  const [menuOpen, setMenuOpen] = useState(false);

  function handleRemove() {
    setMenuOpen(false);
    Alert.alert('Remove stream?', `Remove "${stream.name}" from your Streams list?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: onRemove },
    ]);
  }

  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3 px-4 py-3 active:opacity-70">
      <View className="w-14 h-14">
        <View className="w-14 h-14 rounded-full bg-surfaceAlt items-center justify-center overflow-hidden">
          {summary?.avatarUrl ? (
            <Image source={{ uri: summary.avatarUrl }} style={{ width: 56, height: 56 }} resizeMode="cover" />
          ) : (
            <Icon name={platformIconName} size={26} color={platformIconColor} />
          )}
        </View>
        {summary?.avatarUrl ? (
          <View
            className="absolute -bottom-0.5 -right-0.5 bg-bg rounded-full items-center justify-center"
            style={{ width: 20, height: 20 }}
          >
            <Icon name={platformIconName} size={13} color={platformIconColor} />
          </View>
        ) : null}
      </View>
      <View className="flex-1">
        <Text className="text-textPrimary text-body font-medium" numberOfLines={1}>
          {stream.name}
        </Text>
        {summary?.subscriberCount != null ? (
          <Text className="text-textSecondary text-subtitle" numberOfLines={1}>
            {formatCompactCount(summary.subscriberCount)} subscribers
          </Text>
        ) : null}
      </View>
      {onEdit || onRemove ? (
        menuOpen ? (
          <View className="flex-row items-center gap-4 pl-1">
            {onEdit ? (
              <Pressable
                onPress={() => {
                  setMenuOpen(false);
                  onEdit();
                }}
                hitSlop={8}
              >
                <Icon name="pencil-outline" size={18} color={colors.textSecondary} />
              </Pressable>
            ) : null}
            {onRemove ? (
              <Pressable onPress={handleRemove} hitSlop={8}>
                <Icon name="trash-outline" size={18} color={colors.live} />
              </Pressable>
            ) : null}
          </View>
        ) : (
          <Pressable onPress={() => setMenuOpen(true)} hitSlop={8} className="pl-1">
            <Icon name="ellipsis-vertical" size={20} color={colors.textMuted} />
          </Pressable>
        )
      ) : null}
    </Pressable>
  );
}
