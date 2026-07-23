import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryGridCard } from '@/components/category/CategoryGridCard';
import { CategoryGridSkeleton } from '@/components/category/CategoryGridSkeleton';
import { Icon } from '@/components/common/Icon';
import { useCategories } from '@/hooks/useCategories';
import { useAllChannels } from '@/hooks/useChannels';
import { colors } from '@/theme/theme';

type GridItem = { id: string; name: string; count: number };

export default function CategoriesScreen() {
  const insets = useSafeAreaInsets();
  const { data: categories = [], isLoading } = useCategories();
  const { data: channels = [] } = useAllChannels();

  const items: GridItem[] = [
    { id: 'all', name: 'All Channels', count: channels.length },
    ...categories.map((c) => ({ id: c.id, name: c.name, count: c.channelCount })),
  ];

  const rows: GridItem[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Categories</Text>
      </View>

      {isLoading ? (
        <CategoryGridSkeleton />
      ) : (
        <FlashList
          data={rows}
          keyExtractor={(row) => row.map((i) => i.id).join('-')}
          contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 16 }}
          renderItem={({ item: row }) => (
            <View className="flex-row gap-3 mb-3">
              {row.map((item) => (
                <CategoryGridCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  count={item.count}
                  onPress={() =>
                    router.navigate(item.id === 'all' ? '/(tabs)/channels' : `/(tabs)/channels?category=${item.id}`)
                  }
                />
              ))}
              {row.length === 1 ? <View className="flex-1" /> : null}
            </View>
          )}
        />
      )}
    </View>
  );
}
