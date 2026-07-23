import { Pressable, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

interface ChannelDetailActionsProps {
  isFavorite: boolean;
  onPlay: () => void;
  onToggleFavorite: () => void;
}

export function ChannelDetailActions({ isFavorite, onPlay, onToggleFavorite }: ChannelDetailActionsProps) {
  return (
    <View className="flex-row gap-3 px-4">
      <Pressable
        onPress={onPlay}
        className="flex-1 flex-row items-center justify-center gap-2 bg-primary rounded-md py-3 active:opacity-80"
      >
        <Icon name="play" size={18} color="#FFFFFF" />
        <Text className="text-white text-body font-semibold">Play Now</Text>
      </Pressable>
      <Pressable
        onPress={onToggleFavorite}
        className="flex-1 flex-row items-center justify-center gap-2 rounded-md py-3 border active:opacity-80"
        style={{ borderColor: colors.border }}
      >
        <Icon
          name={isFavorite ? 'star' : 'star-outline'}
          size={18}
          color={isFavorite ? colors.primary : colors.textPrimary}
        />
        <Text className="text-textPrimary text-body font-semibold">
          {isFavorite ? 'Favorited' : 'Add to Favorites'}
        </Text>
      </Pressable>
    </View>
  );
}
