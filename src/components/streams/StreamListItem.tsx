import { Pressable, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { CustomStream } from '@/types/customStream';

interface StreamListItemProps {
  stream: CustomStream;
  onPress: () => void;
  onRemove: () => void;
}

export function StreamListItem({ stream, onPress, onRemove }: StreamListItemProps) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3 px-4 py-3 active:opacity-70">
      <View className="w-11 h-11 rounded-md bg-surfaceAlt items-center justify-center">
        <Icon
          name={stream.platform === 'youtube' ? 'logo-youtube' : 'logo-facebook'}
          size={22}
          color={stream.platform === 'youtube' ? '#FF0000' : '#1877F2'}
        />
      </View>
      <View className="flex-1">
        <Text className="text-textPrimary text-body font-medium" numberOfLines={1}>
          {stream.name}
        </Text>
        <Text className="text-textSecondary text-subtitle" numberOfLines={1}>
          {stream.platform === 'youtube' ? 'YouTube' : 'Facebook'}
        </Text>
        <Text className="text-textMuted text-caption" numberOfLines={1}>
          {stream.identifier}
        </Text>
      </View>
      <Pressable onPress={onRemove} hitSlop={8} className="pl-1">
        <Icon name="trash-outline" size={20} color={colors.textMuted} />
      </Pressable>
    </Pressable>
  );
}
