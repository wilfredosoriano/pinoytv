import { Image, Pressable, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { LiveBadge } from '@/components/layout/LiveBadge';
import { colors } from '@/theme/theme';

interface VideoOverlayTopProps {
  logoUrl: string | null;
  onBack?: () => void;
}

export function VideoOverlayTop({ logoUrl, onBack }: VideoOverlayTopProps) {
  return (
    <View
      className="absolute inset-0 flex-row items-start justify-between p-3"
      style={{ pointerEvents: 'box-none' }}
    >
      <View className="flex-row items-center gap-2">
        {onBack ? (
          <Pressable onPress={onBack} hitSlop={8} className="bg-black/50 rounded-full p-1.5">
            <Icon name="chevron-back" size={20} color={colors.textPrimary} />
          </Pressable>
        ) : null}
        {logoUrl ? (
          <Image source={{ uri: logoUrl }} style={{ width: 40, height: 40, opacity: 0.85 }} resizeMode="contain" />
        ) : null}
      </View>
      <View className="flex-row items-center gap-1.5">
        <LiveBadge size="sm" />
        <View className="bg-black/50 rounded px-1.5 py-0.5">
          <Text className="text-white text-[10px] font-bold">PG</Text>
        </View>
      </View>
    </View>
  );
}

function formatElapsed(seconds: number): string {
  const m = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const s = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');
  return `${m}:${s}`;
}

interface LiveProgressBarProps {
  elapsedSeconds: number;
}

export function LiveProgressBar({ elapsedSeconds }: LiveProgressBarProps) {
  return (
    <View className="px-4 gap-1.5">
      <View className="flex-row items-center gap-2">
        <View className="w-1.5 h-1.5 rounded-full bg-live" />
        <View className="flex-1 h-1 rounded-full bg-white/20 overflow-hidden">
          <View className="h-full w-full bg-live" />
        </View>
      </View>
      <View className="flex-row items-center justify-between">
        <Text className="text-textSecondary text-caption">{formatElapsed(elapsedSeconds)}</Text>
        <Text className="text-live text-caption font-semibold">Live</Text>
      </View>
    </View>
  );
}
