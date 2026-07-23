import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ReorderableFavoritesList } from '@/components/channel/ReorderableFavoritesList';
import { ChannelListItem } from '@/components/channel/ChannelListItem';
import { EmptyState } from '@/components/common/EmptyState';
import { ListRowSkeletonGroup } from '@/components/common/ListRowSkeleton';
import { useFavorites, useReorderFavorites, useToggleFavorite } from '@/hooks/useFavorites';

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { data: favorites = [], isLoading } = useFavorites();
  const reorderFavorites = useReorderFavorites();
  const toggleFavorite = useToggleFavorite();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <Text className="text-textPrimary text-screenTitle font-bold">Favorites</Text>
        {favorites.length > 0 ? (
          <Pressable onPress={() => setIsEditing((e) => !e)} hitSlop={8}>
            <Text className="text-primary text-body font-medium">{isEditing ? 'Done' : 'Edit'}</Text>
          </Pressable>
        ) : null}
      </View>

      {isLoading ? (
        <ListRowSkeletonGroup count={6} trailing={false} />
      ) : favorites.length === 0 ? (
        <EmptyState
          icon="star-outline"
          title="No favorites yet"
          message="Tap the star on any channel to add it here."
        />
      ) : isEditing ? (
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}>
          <ReorderableFavoritesList
            channels={favorites}
            onRemove={(channelId) => toggleFavorite.mutate({ channelId, isCurrentlyFavorite: true })}
            onReorder={(orderedIds) => reorderFavorites.mutate(orderedIds)}
          />
        </ScrollView>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}>
          {favorites.map((channel) => (
            <ChannelListItem key={channel.id} channel={channel} isFavorite onToggleFavorite={undefined} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}
