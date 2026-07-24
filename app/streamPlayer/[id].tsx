import { useState } from 'react';
import { ActivityIndicator, Linking, Pressable, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { Icon } from '@/components/common/Icon';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { LiveBadge } from '@/components/layout/LiveBadge';
import { useCustomStream } from '@/hooks/useCustomStreams';
import { useYoutubeChannelStatus } from '@/hooks/useYoutubeChannelStatus';
import { isYouTubeChannelId } from '@/lib/youtube';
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

/**
 * The WebView needs a real https origin for the embed to get a valid Referer header at all
 * (fixes "Error 153"), but using youtube.com's own domain here gets explicitly rejected as
 * spoofing ("EMBEDDER_IDENTITY_DENIED") - any other domain works, so use our own app's.
 */
function buildEmbedHtml(videoId: string): string {
  const src = `https://www.youtube.com/embed/${videoId}?autoplay=1&playsinline=1`;
  return `<!doctype html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
    <style>html,body{margin:0;padding:0;background:#000;height:100%;overflow:hidden;}iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0;}</style>
  </head>
  <body>
    <iframe src="${src}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>
  </body>
</html>`;
}

export default function StreamPlayerScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: stream, isLoading } = useCustomStream(id);
  const [embedFailed, setEmbedFailed] = useState(false);

  const isChannelLookup = !!stream && isYouTubeChannelId(stream.identifier);
  const {
    data: channelStatus,
    isLoading: isCheckingUpload,
    isFetching: isRechecking,
    isError: checkErrored,
    error: checkError,
    refetch: recheck,
  } = useYoutubeChannelStatus(isChannelLookup ? stream!.identifier : undefined);

  if (isLoading || !stream) return <LoadingSpinner />;

  const playableVideoId = isChannelLookup
    ? channelStatus?.videoId ?? null
    : extractYouTubeVideoId(stream.identifier);
  const hasContent = isChannelLookup ? !!playableVideoId : true;

  function handleWatchExternally() {
    if (!stream || !playableVideoId) return;
    Linking.openURL(`https://www.youtube.com/watch?v=${playableVideoId}`);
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
          <Pressable onPress={() => recheck()} hitSlop={8} disabled={isRechecking}>
            {isRechecking ? (
              <ActivityIndicator size="small" color={colors.textPrimary} />
            ) : (
              <Icon name="refresh" size={20} color={colors.textPrimary} />
            )}
          </Pressable>
        ) : null}
      </View>

      {isChannelLookup && isCheckingUpload ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : isChannelLookup && checkErrored ? (
        <View className="flex-1 items-center justify-center gap-3 px-8">
          <Icon name="warning-outline" size={36} color={colors.textMuted} />
          <Text className="text-textPrimary text-body font-semibold text-center">Couldn't check live status</Text>
          <Text className="text-textMuted text-caption text-center">
            {checkError instanceof Error ? checkError.message : 'Unknown error'}
          </Text>
          <Pressable onPress={() => recheck()} className="flex-row items-center gap-2 bg-surface rounded-full px-4 py-2">
            <Icon name="refresh" size={16} color={colors.textPrimary} />
            <Text className="text-textPrimary text-subtitle">Try again</Text>
          </Pressable>
        </View>
      ) : !hasContent ? (
        <View className="flex-1 items-center justify-center gap-3 px-8">
          <Icon name="logo-youtube" size={36} color={colors.textMuted} />
          <Text className="text-textPrimary text-body font-semibold text-center">
            {stream.name} isn't live right now
          </Text>
          <View className="flex-row gap-3">
            <Pressable onPress={() => recheck()} className="flex-row items-center gap-2 bg-surface rounded-full px-4 py-2">
              <Icon name="refresh" size={16} color={colors.textPrimary} />
              <Text className="text-textPrimary text-subtitle">Check again</Text>
            </Pressable>
            <Pressable onPress={handleOpenChannel} className="flex-row items-center gap-2 bg-surface rounded-full px-4 py-2">
              <Text className="text-textPrimary text-subtitle">View channel</Text>
            </Pressable>
          </View>
        </View>
      ) : embedFailed ? (
        <View className="flex-1 items-center justify-center gap-3 px-8">
          <Icon name="warning-outline" size={36} color={colors.textMuted} />
          <Text className="text-textPrimary text-body font-semibold text-center">
            This video can't be played in-app
          </Text>
          <Pressable
            onPress={handleWatchExternally}
            className="flex-row items-center gap-2 bg-primary rounded-full px-5 py-3"
          >
            <Icon name="logo-youtube" size={18} color="#FFFFFF" />
            <Text className="text-white text-body font-semibold">Watch on YouTube</Text>
          </Pressable>
        </View>
      ) : (
        <>
          {isChannelLookup && channelStatus?.title ? (
            <View className="flex-row items-center gap-2 px-4 pb-2">
              {channelStatus.isLive ? <LiveBadge size="sm" /> : null}
              <Text className="text-textSecondary text-subtitle flex-1" numberOfLines={2}>
                {channelStatus.title}
              </Text>
            </View>
          ) : null}
          <View className="w-full bg-black" style={{ aspectRatio: 16 / 9 }}>
            <WebView
              key={playableVideoId ?? undefined}
              source={{ html: buildEmbedHtml(playableVideoId as string), baseUrl: 'https://pinoytv.app' }}
              style={{ flex: 1 }}
              allowsInlineMediaPlayback
              allowsFullscreenVideo
              mediaPlaybackRequiresUserAction={false}
              javaScriptEnabled
              domStorageEnabled
              originWhitelist={['*']}
              onError={() => setEmbedFailed(true)}
              onHttpError={() => setEmbedFailed(true)}
            />
          </View>
          <Pressable onPress={handleWatchExternally} className="flex-row items-center justify-center gap-2 py-3">
            <Icon name="open-outline" size={16} color={colors.textSecondary} />
            <Text className="text-textSecondary text-subtitle">Open on YouTube instead</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}
