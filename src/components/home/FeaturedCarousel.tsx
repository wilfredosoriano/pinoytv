import { useState } from 'react';
import { FlatList, Image, Pressable, Text, View, useWindowDimensions, type NativeSyntheticEvent, type NativeScrollEvent } from 'react-native';
import { router } from 'expo-router';
import { LiveBadge } from '@/components/layout/LiveBadge';
import { useNavigateOnce } from '@/hooks/useNavigateOnce';
import { getCategoryTint } from '@/theme/categoryVisuals';
import type { Channel } from '@/types/channel';

export interface FeaturedItem {
  channel: Channel;
}

interface FeaturedCarouselProps {
  items: FeaturedItem[];
}

export function FeaturedCarousel({ items }: FeaturedCarouselProps) {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const navigateOnce = useNavigateOnce();

  if (items.length === 0) return null;

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setActiveIndex(index);
  };

  return (
    <View className="mb-2">
      <FlatList
        data={items}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        keyExtractor={(item) => item.channel.id}
        renderItem={({ item }) => {
          const tint = getCategoryTint(item.channel.categoryId ?? 'general');
          return (
            <View style={{ width }} className="px-4">
              <Pressable
                onPress={() => navigateOnce(() => router.push(`/player/${item.channel.id}`))}
                className="rounded-lg overflow-hidden active:opacity-90"
              >
                <View
                  className="h-44 items-center justify-center"
                  style={{ backgroundColor: tint.bg }}
                >
                  {item.channel.logoUrl ? (
                    <Image
                      source={{ uri: item.channel.logoUrl }}
                      style={{ width: 96, height: 96 }}
                      resizeMode="contain"
                    />
                  ) : null}
                  {item.channel.isLive ? (
                    <View className="absolute top-3 left-3">
                      <LiveBadge />
                    </View>
                  ) : null}
                </View>
                <View className="bg-surface px-4 py-3 gap-0.5">
                  <Text className="text-textPrimary text-body font-semibold">{item.channel.name}</Text>
                  <Text className="text-textSecondary text-subtitle" numberOfLines={1}>
                    Live Broadcast
                  </Text>
                </View>
              </Pressable>
            </View>
          );
        }}
      />
      <View className="flex-row justify-center gap-1.5 mt-3">
        {items.map((item, index) => (
          <View
            key={item.channel.id}
            className={`h-1.5 rounded-full ${index === activeIndex ? 'w-4 bg-primary' : 'w-1.5 bg-border'}`}
          />
        ))}
      </View>
    </View>
  );
}
