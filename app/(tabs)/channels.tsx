import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SearchInput } from '@/components/layout/SearchInput';
import { ChannelListItem } from '@/components/channel/ChannelListItem';
import { CategoryFilterModal } from '@/components/category/CategoryFilterModal';
import { StreamListItem } from '@/components/streams/StreamListItem';
import { Icon } from '@/components/common/Icon';
import { EmptyState } from '@/components/common/EmptyState';
import { ListRowSkeletonGroup } from '@/components/common/ListRowSkeleton';
import { useAllChannels } from '@/hooks/useChannels';
import { useCategories } from '@/hooks/useCategories';
import { useCustomStreams } from '@/hooks/useCustomStreams';
import { useFavorites, useToggleFavorite } from '@/hooks/useFavorites';
import { colors } from '@/theme/theme';
import type { Channel } from '@/types/channel';
import type { CustomStream } from '@/types/customStream';

type ListRow =
  | { type: 'streamHeader' }
  | { type: 'stream'; stream: CustomStream }
  | { type: 'channelHeader' }
  | { type: 'header'; letter: string }
  | { type: 'channel'; channel: Channel };

export default function ChannelsScreen() {
  const insets = useSafeAreaInsets();
  const { focusSearch, category } = useLocalSearchParams<{ focusSearch?: string; category?: string }>();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(category ?? null);
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    setCategoryFilter(category ?? null);
  }, [category]);

  const { data: channels = [], isLoading } = useAllChannels();
  const { data: categories = [] } = useCategories();
  const { data: customStreams = [] } = useCustomStreams();
  const { data: favorites = [] } = useFavorites();
  const toggleFavorite = useToggleFavorite();
  const favoriteIds = useMemo(() => new Set(favorites.map((f) => f.id)), [favorites]);
  const activeCategoryName = categories.find((c) => c.id === categoryFilter)?.name ?? null;

  const filtered = useMemo(() => {
    let result = channels;
    if (categoryFilter) {
      result = result.filter((c) => c.categoryId === categoryFilter);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter(
        (c) => c.name.toLowerCase().includes(q) || c.network?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [channels, query, categoryFilter]);

  const matchedStreams = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim().toLowerCase();
    return customStreams.filter((s) => s.name.toLowerCase().includes(q));
  }, [customStreams, query]);

  const rows = useMemo<ListRow[]>(() => {
    const result: ListRow[] = [];

    if (matchedStreams.length > 0) {
      result.push({ type: 'streamHeader' });
      for (const stream of matchedStreams) {
        result.push({ type: 'stream', stream });
      }
      if (filtered.length > 0) {
        result.push({ type: 'channelHeader' });
      }
    }

    let lastLetter = '';
    for (const channel of filtered) {
      const letter = channel.sortName.charAt(0).toUpperCase();
      if (letter !== lastLetter) {
        result.push({ type: 'header', letter });
        lastLetter = letter;
      }
      result.push({ type: 'channel', channel });
    }
    return result;
  }, [filtered, matchedStreams]);

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <Text className="text-textPrimary text-screenTitle font-bold">All Channels</Text>
        <Pressable onPress={() => setFilterModalVisible(true)} hitSlop={8}>
          <Icon name="filter" size={20} color={categoryFilter ? colors.primary : colors.textSecondary} />
        </Pressable>
      </View>

      <SearchInput
        ref={inputRef}
        value={query}
        onChangeText={setQuery}
        autoFocus={focusSearch === '1'}
      />

      {activeCategoryName ? (
        <View className="flex-row px-4 pb-2">
          <Pressable
            onPress={() => setCategoryFilter(null)}
            className="flex-row items-center gap-1.5 bg-surface rounded-full px-3 py-1.5"
          >
            <Text className="text-textPrimary text-caption">{activeCategoryName}</Text>
            <Icon name="close-circle" size={16} color={colors.textSecondary} />
          </Pressable>
        </View>
      ) : null}

      <CategoryFilterModal
        visible={filterModalVisible}
        categories={categories}
        selectedCategoryId={categoryFilter}
        onSelect={setCategoryFilter}
        onClose={() => setFilterModalVisible(false)}
      />

      {isLoading ? (
        <ListRowSkeletonGroup count={10} />
      ) : rows.length === 0 ? (
        <EmptyState icon="tv-outline" title="No channels found" message="Try a different search term." />
      ) : (
        <FlashList
          data={rows}
          keyExtractor={(row, index) => {
            switch (row.type) {
              case 'header':
                return `h-${row.letter}-${index}`;
              case 'streamHeader':
                return `streamHeader-${index}`;
              case 'channelHeader':
                return `channelHeader-${index}`;
              case 'stream':
                return `stream-${row.stream.id}-${index}`;
              case 'channel':
                return `channel-${row.channel.id}-${index}`;
            }
          }}
          getItemType={(row) => row.type}
          renderItem={({ item }) => {
            switch (item.type) {
              case 'streamHeader':
                return (
                  <View className="bg-bgAlt px-4 py-1.5">
                    <Text className="text-textMuted text-caption font-semibold">Streams</Text>
                  </View>
                );
              case 'channelHeader':
                return (
                  <View className="bg-bgAlt px-4 py-1.5">
                    <Text className="text-textMuted text-caption font-semibold">Channels</Text>
                  </View>
                );
              case 'header':
                return (
                  <View className="bg-bgAlt px-4 py-1.5">
                    <Text className="text-textMuted text-caption font-semibold">{item.letter}</Text>
                  </View>
                );
              case 'stream':
                return (
                  <StreamListItem stream={item.stream} onPress={() => router.push(`/streamPlayer/${item.stream.id}`)} />
                );
              case 'channel':
                return (
                  <ChannelListItem
                    channel={item.channel}
                    isFavorite={favoriteIds.has(item.channel.id)}
                    onToggleFavorite={() =>
                      toggleFavorite.mutate({
                        channelId: item.channel.id,
                        isCurrentlyFavorite: favoriteIds.has(item.channel.id),
                      })
                    }
                  />
                );
            }
          }}
          contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
        />
      )}
    </View>
  );
}
