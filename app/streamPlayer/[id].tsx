import { ActivityIndicator, Linking, Pressable, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { LiveBadge } from '@/components/layout/LiveBadge';
import { useCustomStream } from '@/hooks/useCustomStreams';
import { useYoutubeLiveVideoId } from '@/hooks/useYoutubeLive';
import { colors } from '@/theme/theme';

/** Accepts a bare video ID or any common YouTube URL shape and returns just the video ID. */
function extractYouTubeVideoId(input: string): string {
  const trimmed = input.trim();
  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]{10,12})/,
    /youtube\.com\/watch\?(?:.*&)?v=([a-zA-Z0-9_-]{10,12})/,
    /youtube\.com\/live\/([a-zA-Z0-9_-]{10,12})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{10,12})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{10,12})/,
  ];
  for (const re of patterns) {
    const match = trimmed.match(re);
    if (match) return match[1];
  }
  return trimmed;
}

/** A YouTube channel ID always looks like "UC" + 22 more characters. */
function isYouTubeChannelId(input: string): boolean {
  return /^UC[a-zA-Z0-9_-]{22}$/.test(input.trim());
}

export default function StreamPlayerScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: stream, isLoading } = useCustomStream(id);

  const isChannelLookup = stream?.platform === 'youtube' && isYouTubeChannelId(stream.identifier);
  const {
    data: liveCheck,
    isLoading: isCheckingLive,
    isFetching: isRecheckingLive,
    isError: liveCheckErrored,
    error: liveCheckError,
    refetch: recheckLive,
  } = useYoutubeLiveVideoId(isChannelLookup ? stream!.identifier : undefined);

  if (isLoading || !stream) return <LoadingSpinner />;

  const isLive = isChannelLookup ? !!liveCheck?.videoId : true;
  const iconName = stream.platform === 'youtube' ? 'logo-youtube' : 'logo-facebook';
  const iconColor = stream.platform === 'youtube' ? '#FF0000' : '#1877F2';

  function handleWatch() {
    if (!stream) return;
    const url =
      stream.platform === 'youtube'
        ? `https://www.youtube.com/watch?v=${isChannelLookup ? liveCheck?.videoId : extractYouTubeVideoId(stream.identifier)}`
        : stream.identifier;
    Linking.openURL(url);
  }

  function handleOpenChannel() {
    if (!stream) return;
    Linking.openURL(`https://www.youtube.com/channel/${stream.identifier}`);
  }

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="chevron-back" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-body font-semibold flex-1" numberOfLines={1}>
          {stream.name}
        </Text>
        {isChannelLookup ? (
          <Pressable onPress={() => recheckLive()} hitSlop={8} disabled={isRecheckingLive}>
            {isRecheckingLive ? (
              <ActivityIndicator size="small" color={colors.textPrimary} />
            ) : (
              <Icon name="refresh" size={20} color={colors.textPrimary} />
            )}
          </Pressable>
        ) : null}
      </View>

      <View className="flex-1 items-center justify-center gap-4 px-8">
        <View className="w-20 h-20 rounded-full bg-surfaceAlt items-center justify-center">
          <Icon name={iconName} size={36} color={iconColor} />
        </View>

        {isChannelLookup && isCheckingLive ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : isChannelLookup && liveCheckErrored ? (
          <>
            <Text className="text-textPrimary text-body font-semibold text-center">
              Couldn't check live status
            </Text>
            <Text className="text-textMuted text-caption text-center">
              {liveCheckError instanceof Error ? liveCheckError.message : 'Unknown error'}
            </Text>
            <Pressable
              onPress={() => recheckLive()}
              className="flex-row items-center gap-2 bg-surface rounded-full px-4 py-2"
            >
              <Icon name="refresh" size={16} color={colors.textPrimary} />
              <Text className="text-textPrimary text-subtitle">Try again</Text>
            </Pressable>
          </>
        ) : isChannelLookup && !isLive ? (
          <>
            <Text className="text-textPrimary text-body font-semibold text-center">
              {stream.name} isn't live right now
            </Text>
            <View className="flex-row gap-3">
              <Pressable
                onPress={() => recheckLive()}
                className="flex-row items-center gap-2 bg-surface rounded-full px-4 py-2"
              >
                <Icon name="refresh" size={16} color={colors.textPrimary} />
                <Text className="text-textPrimary text-subtitle">Check again</Text>
              </Pressable>
              <Pressable
                onPress={handleOpenChannel}
                className="flex-row items-center gap-2 bg-surface rounded-full px-4 py-2"
              >
                <Text className="text-textPrimary text-subtitle">View channel</Text>
              </Pressable>
            </View>
          </>
        ) : (
          <>
            <View className="flex-row items-center gap-2">
              <LiveBadge size="sm" />
              <Text className="text-textPrimary text-body font-semibold text-center">
                {stream.name} is live now
              </Text>
            </View>
            <Pressable
              onPress={handleWatch}
              className="flex-row items-center gap-2 bg-primary rounded-full px-5 py-3"
            >
              <Icon name={iconName} size={18} color="#FFFFFF" />
              <Text className="text-white text-body font-semibold">
                Watch on {stream.platform === 'youtube' ? 'YouTube' : 'Facebook'}
              </Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}
