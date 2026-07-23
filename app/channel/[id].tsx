import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChannelLogo } from '@/components/channel/ChannelLogo';
import { ChannelDetailActions } from '@/components/channel/ChannelDetailActions';
import { LiveBadge } from '@/components/layout/LiveBadge';
import { Icon } from '@/components/common/Icon';
import { ChannelDetailsSkeleton } from '@/components/channel/ChannelDetailsSkeleton';
import { useChannel } from '@/hooks/useChannels';
import { useIsFavorite, useToggleFavorite } from '@/hooks/useFavorites';
import { useCategories } from '@/hooks/useCategories';
import { useNavigateOnce } from '@/hooks/useNavigateOnce';
import { colors } from '@/theme/theme';

export default function ChannelDetailsScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: channel, isLoading } = useChannel(id);
  const { data: isFavorite = false } = useIsFavorite(id);
  const { data: categories = [] } = useCategories();
  const toggleFavorite = useToggleFavorite();
  const navigateOnce = useNavigateOnce();

  const category = categories.find((c) => c.id === channel?.categoryId);

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
      </View>

      {isLoading || !channel ? (
        <ChannelDetailsSkeleton />
      ) : (
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
        <View className="items-center gap-3 px-4 mb-6">
          <ChannelLogo logoUrl={channel.logoUrl} size={96} radius={20} />
          <View className="items-center">
            <Text className="text-textPrimary text-xl font-bold">{channel.name}</Text>
            {channel.network ? <Text className="text-textSecondary text-subtitle">{channel.network}</Text> : null}
          </View>

          {channel.isLive ? (
            <View className="flex-row items-center gap-2 bg-surface rounded-md px-3 py-2">
              <LiveBadge size="sm" />
              <Text className="text-textPrimary text-subtitle" numberOfLines={1}>
                Live Broadcast
              </Text>
            </View>
          ) : null}
        </View>

        <View className="mb-6">
          <ChannelDetailActions
            isFavorite={isFavorite}
            onPlay={() => navigateOnce(() => router.push(`/player/${channel.id}`))}
            onToggleFavorite={() =>
              toggleFavorite.mutate({ channelId: channel.id, isCurrentlyFavorite: isFavorite })
            }
          />
        </View>

        {channel.description ? (
          <View className="px-4 mb-6 gap-2">
            <Text className="text-textPrimary text-sectionHeader font-semibold">Description</Text>
            <Text className="text-textSecondary text-body leading-5">{channel.description}</Text>
          </View>
        ) : null}

        {category ? (
          <View className="px-4 mb-6 gap-2">
            <Text className="text-textPrimary text-sectionHeader font-semibold">Category</Text>
            <View className="self-start bg-surface rounded-full px-3 py-1.5">
              <Text className="text-textPrimary text-subtitle">{category.name}</Text>
            </View>
          </View>
        ) : null}

        {channel.website ? (
          <View className="px-4 gap-2">
            <Text className="text-textPrimary text-sectionHeader font-semibold">Website</Text>
            <Pressable onPress={() => Linking.openURL(channel.website as string)}>
              <Text className="text-secondary text-body underline">{channel.website}</Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
      )}
    </View>
  );
}
