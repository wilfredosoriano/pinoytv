import { useEffect, useMemo } from 'react';
import { View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { FavoriteListItem } from './FavoriteListItem';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { Channel } from '@/types/channel';

const ROW_HEIGHT = 72;

type Positions = ReturnType<typeof useSharedValue<Record<string, number>>>;

interface DraggableRowProps {
  channel: Channel;
  count: number;
  positions: Positions;
  order: string[];
  onRemove: (channelId: string) => void;
  onDragEnd: (newOrder: string[]) => void;
}

function DraggableRow({ channel, count, positions, order, onRemove, onDragEnd }: DraggableRowProps) {
  const isDragging = useSharedValue(false);
  const dragTop = useSharedValue(0);

  const commitOrder = (finalPositions: Record<string, number>) => {
    const newOrder = [...order].sort((a, b) => finalPositions[a] - finalPositions[b]);
    onDragEnd(newOrder);
  };

  const pan = Gesture.Pan()
    .onStart(() => {
      isDragging.value = true;
      dragTop.value = positions.value[channel.id] * ROW_HEIGHT;
    })
    .onUpdate((event) => {
      const startIndex = positions.value[channel.id];
      dragTop.value = startIndex * ROW_HEIGHT + event.translationY;

      const targetIndex = Math.min(count - 1, Math.max(0, Math.round(dragTop.value / ROW_HEIGHT)));
      const currentIndex = positions.value[channel.id];
      if (targetIndex !== currentIndex) {
        const swappedId = order.find((id) => positions.value[id] === targetIndex);
        if (swappedId && swappedId !== channel.id) {
          const next = { ...positions.value };
          next[swappedId] = currentIndex;
          next[channel.id] = targetIndex;
          positions.value = next;
        }
      }
    })
    .onEnd(() => {
      const finalIndex = positions.value[channel.id];
      dragTop.value = withTiming(finalIndex * ROW_HEIGHT);
      isDragging.value = false;
      runOnJS(commitOrder)(positions.value);
    });

  const containerStyle = useAnimatedStyle(() => {
    const restingTop = positions.value[channel.id] * ROW_HEIGHT;
    return {
      position: 'absolute',
      top: isDragging.value ? dragTop.value : withTiming(restingTop),
      left: 0,
      right: 0,
      zIndex: isDragging.value ? 1 : 0,
      elevation: isDragging.value ? 4 : 0,
    };
  });

  return (
    <Animated.View style={containerStyle}>
      <FavoriteListItem
        channel={channel}
        onRemove={() => onRemove(channel.id)}
        dragHandle={
          <GestureDetector gesture={pan}>
            <View className="p-2" hitSlop={8}>
              <Icon name="reorder-three" size={20} color={colors.textMuted} />
            </View>
          </GestureDetector>
        }
      />
    </Animated.View>
  );
}

interface ReorderableFavoritesListProps {
  channels: Channel[];
  onRemove: (channelId: string) => void;
  onReorder: (orderedChannelIds: string[]) => void;
}

export function ReorderableFavoritesList({ channels, onRemove, onReorder }: ReorderableFavoritesListProps) {
  const order = useMemo(() => channels.map((c) => c.id), [channels]);
  const positions = useSharedValue<Record<string, number>>(
    Object.fromEntries(order.map((id, index) => [id, index]))
  );

  useEffect(() => {
    positions.value = Object.fromEntries(order.map((id, index) => [id, index]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order.join(',')]);

  return (
    <View style={{ height: channels.length * ROW_HEIGHT }}>
      {channels.map((channel) => (
        <DraggableRow
          key={channel.id}
          channel={channel}
          count={channels.length}
          positions={positions}
          order={order}
          onRemove={onRemove}
          onDragEnd={onReorder}
        />
      ))}
    </View>
  );
}
