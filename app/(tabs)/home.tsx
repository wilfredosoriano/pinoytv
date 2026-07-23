import { useMemo } from 'react';
import { ActivityIndicator, ScrollView, Text, View, Pressable } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { RefreshBanner } from '@/components/common/RefreshBanner';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { FeaturedCarousel } from '@/components/home/FeaturedCarousel';
import { HomeSkeleton } from '@/components/home/HomeSkeleton';
import { CategoryPill } from '@/components/category/CategoryPill';
import { ChannelCard } from '@/components/channel/ChannelCard';
import { RecentlyWatchedCard } from '@/components/channel/RecentlyWatchedCard';
import { usePopularChannels } from '@/hooks/useChannels';
import { useCategories } from '@/hooks/useCategories';
import { useRecentlyWatched } from '@/hooks/useRecentlyWatched';
import { useRefreshChannels } from '@/hooks/useBootstrap';
import { colors } from '@/theme/theme';

const FEATURED_COUNT = 5;
const CATEGORY_PREVIEW_COUNT = 5;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { data: popular = [], isLoading: loadingPopular } = usePopularChannels(10);
  const { data: categories = [], isLoading: loadingCategories } = useCategories();
  const { data: recentlyWatched = [] } = useRecentlyWatched();

  const featuredChannels = useMemo(() => popular.slice(0, FEATURED_COUNT), [popular]);
  const featuredItems = useMemo(() => featuredChannels.map((channel) => ({ channel })), [featuredChannels]);

  const isLoading = loadingPopular || loadingCategories;

  const refreshChannels = useRefreshChannels();

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <RefreshBanner visible={refreshChannels.isPending} label="Refreshing channels..." topOffset={insets.top} />

      <View className="flex-row items-center justify-between px-4 py-3">
        <Pressable hitSlop={8} onPress={() => refreshChannels.mutate()} disabled={refreshChannels.isPending}>
          {refreshChannels.isPending ? (
            <ActivityIndicator size="small" color={colors.textPrimary} />
          ) : (
            <Icon name="refresh" size={24} color={colors.textPrimary} />
          )}
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Pinoy TV</Text>
        <Pressable hitSlop={8} onPress={() => router.push('/(tabs)/channels?focusSearch=1')}>
          <Icon name="search" size={22} color={colors.textPrimary} />
        </Pressable>
      </View>

      {isLoading ? (
        <HomeSkeleton />
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }} showsVerticalScrollIndicator={false}>
          <FeaturedCarousel items={featuredItems} />

          <SectionHeader title="Categories" onViewAll={() => router.push('/categories')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}>
            {categories.slice(0, CATEGORY_PREVIEW_COUNT).map((c) => (
              <CategoryPill
                key={c.id}
                id={c.id}
                name={c.name}
                onPress={() => router.push(`/(tabs)/channels?category=${c.id}`)}
              />
            ))}
          </ScrollView>

          <View className="h-6" />

          <SectionHeader title="Popular Channels" onViewAll={() => router.push('/(tabs)/channels')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}>
            {popular.map((channel) => (
              <ChannelCard key={channel.id} channel={channel} />
            ))}
          </ScrollView>

          {recentlyWatched.length > 0 ? (
            <>
              <View className="h-6" />
              <SectionHeader title="Recently Watched" onViewAll={() => router.push('/(tabs)/favorites')} />
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}>
                {recentlyWatched.map((channel) => (
                  <RecentlyWatchedCard key={channel.id} channel={channel} />
                ))}
              </ScrollView>
            </>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}
