import { Pressable, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

interface VideoControlsProps {
  isPlaying: boolean;
  isLocked: boolean;
  isFullscreen: boolean;
  onTogglePlay: () => void;
  onSeekBack: () => void;
  onSeekForward: () => void;
  onToggleLock: () => void;
  onToggleFullscreen: () => void;
}

export function VideoControls({
  isPlaying,
  isLocked,
  isFullscreen,
  onTogglePlay,
  onSeekBack,
  onSeekForward,
  onToggleLock,
  onToggleFullscreen,
}: VideoControlsProps) {
  if (isLocked) {
    return (
      <View className="flex-row justify-center py-4">
        <Pressable onPress={onToggleLock} hitSlop={12} className="p-2">
          <Icon name="lock-closed" size={24} color={colors.textPrimary} />
        </Pressable>
      </View>
    );
  }

  return (
    <View className="flex-row items-center justify-between px-6 py-4">
      <Pressable onPress={onToggleLock} hitSlop={12}>
        <Icon name="lock-open-outline" size={22} color={colors.textPrimary} />
      </Pressable>
      <Pressable onPress={onSeekBack} hitSlop={12}>
        <Icon name="play-back" size={24} color={colors.textPrimary} />
      </Pressable>
      <Pressable
        onPress={onTogglePlay}
        className="w-14 h-14 rounded-full bg-white/10 items-center justify-center"
        hitSlop={8}
      >
        <Icon name={isPlaying ? 'pause' : 'play'} size={28} color={colors.textPrimary} />
      </Pressable>
      <Pressable onPress={onSeekForward} hitSlop={12}>
        <Icon name="play-forward" size={24} color={colors.textPrimary} />
      </Pressable>
      <Pressable onPress={onToggleFullscreen} hitSlop={12}>
        <Icon name={isFullscreen ? 'contract' : 'expand'} size={22} color={colors.textPrimary} />
      </Pressable>
    </View>
  );
}
