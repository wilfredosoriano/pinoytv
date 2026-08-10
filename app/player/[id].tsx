import { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { FlashList } from '@shopify/flash-list';
import { useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { VideoControls } from '@/components/player/VideoControls';
import { LiveProgressBar, VideoOverlayTop } from '@/components/player/VideoOverlay';
import { UpNextChannelRow } from '@/components/player/UpNextChannelRow';
import { SectionHeader } from '@/components/layout/SectionHeader';
import { Icon } from '@/components/common/Icon';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { EmptyState } from '@/components/common/EmptyState';
import { useAllChannels, useChannel } from '@/hooks/useChannels';
import { useIsFavorite, useToggleFavorite } from '@/hooks/useFavorites';
import { useNavigateOnce } from '@/hooks/useNavigateOnce';
import { useRecordWatched } from '@/hooks/useRecentlyWatched';
import { usePlayerStore } from '@/store/usePlayerStore';
import { useSettingsStore } from '@/store/useSettingsStore';
import { colors } from '@/theme/theme';

const VIDEO_ASPECT_RATIO = 16 / 9;

export default function PlayerScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: channel, isLoading } = useChannel(id);
  const { data: allChannels = [] } = useAllChannels();
  const { data: isFavorite = false } = useIsFavorite(id);
  const toggleFavorite = useToggleFavorite();
  const recordWatched = useRecordWatched();
  const navigateOnce = useNavigateOnce();

  const { isPlaying, isLocked, isMuted, setPlaying, toggleLocked, toggleMuted, reset } = usePlayerStore();
  const { settings } = useSettingsStore();
  const [elapsed, setElapsed] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);

  const videoViewRef = useRef<VideoView>(null);

  const player = useVideoPlayer(channel?.streamUrl ?? null, (p) => {
    p.loop = false;
    if (settings.playbackAutoplay) {
      p.play();
    }
  });

  useEventListener(player, 'statusChange', ({ status }) => {
    setPlaybackError(status === 'error');
  });

  useEffect(() => {
    setPlaying(settings.playbackAutoplay);
    setPlaybackError(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (id) recordWatched.mutate(id);
    return () => reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    player.muted = isMuted;
  }, [isMuted, player]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  function handleTogglePlay() {
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
    setPlaying(!isPlaying);
  }

  function handleToggleFullscreen() {
    setIsFullscreen(!isFullscreen);
  }

  function handleSwitchChannel(nextId: string) {
    navigateOnce(() => router.replace(`/player/${nextId}`));
  }

  if (isLoading || !channel) return <LoadingSpinner />;

  const upNextChannels = allChannels.filter((c) => c.id !== channel.id);

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: isFullscreen ? 0 : insets.top }}>
      <StatusBar hidden={isFullscreen} />
      {isFullscreen ? null : (
        <View className="flex-row items-center gap-3 px-4 py-3">
          <Pressable onPress={() => router.back()} hitSlop={8}>
            <Icon name="chevron-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <View className="flex-1">
            <Text className="text-textPrimary text-body font-semibold" numberOfLines={1}>
              {channel.name}
            </Text>
            <Text className="text-textSecondary text-caption" numberOfLines={1}>
              Live Broadcast
            </Text>
          </View>
          <Pressable onPress={toggleMuted} hitSlop={8}>
            <Icon name={isMuted ? 'volume-mute' : 'volume-high'} size={20} color={colors.textPrimary} />
          </Pressable>
          <Pressable
            onPress={() => toggleFavorite.mutate({ channelId: channel.id, isCurrentlyFavorite: isFavorite })}
            hitSlop={8}
          >
            <Icon name={isFavorite ? 'star' : 'star-outline'} size={20} color={isFavorite ? colors.primary : colors.textPrimary} />
          </Pressable>
        </View>
      )}

      <View className="w-full bg-black" style={isFullscreen ? { flex: 1 } : { aspectRatio: 16 / 9 }}>
        {playbackError ? (
          <EmptyState
            icon="alert-circle-outline"
            title="Channel unavailable"
            message="This stream isn't responding right now. Try again later or pick another channel."
          />
        ) : (
          <View style={isFullscreen ? { flex: 1, justifyContent: 'center' } : { flex: 1 }}>
            <View style={isFullscreen ? { width: '100%', aspectRatio: VIDEO_ASPECT_RATIO } : { flex: 1, width: '100%' }}>
              <VideoView
                key={isFullscreen ? 'fullscreen' : 'inline'}
                ref={videoViewRef}
                style={{ flex: 1 }}
                player={player}
                nativeControls={false}
                contentFit="contain"
                fullscreenOptions={{ enable: false }}
              />
            </View>
          </View>
        )}
        <VideoOverlayTop onBack={isFullscreen && !isLocked ? handleToggleFullscreen : undefined} />

        {isFullscreen ? (
          <View className="absolute left-0 right-0 bottom-0 bg-black/70 pt-3" style={{ paddingBottom: insets.bottom }}>
            <LiveProgressBar elapsedSeconds={elapsed} />
            <VideoControls
              isPlaying={isPlaying}
              isLocked={isLocked}
              isFullscreen={isFullscreen}
              onTogglePlay={handleTogglePlay}
              onSeekBack={() => player.seekBy(-10)}
              onSeekForward={() => player.seekBy(10)}
              onToggleLock={toggleLocked}
              onToggleFullscreen={handleToggleFullscreen}
            />
          </View>
        ) : null}
      </View>

      {isFullscreen ? null : (
        <>
          <View className="pt-3">
            <LiveProgressBar elapsedSeconds={elapsed} />
            <VideoControls
              isPlaying={isPlaying}
              isLocked={isLocked}
              isFullscreen={isFullscreen}
              onTogglePlay={handleTogglePlay}
              onSeekBack={() => player.seekBy(-10)}
              onSeekForward={() => player.seekBy(10)}
              onToggleLock={toggleLocked}
              onToggleFullscreen={handleToggleFullscreen}
            />
          </View>

          <View className="flex-1">
            <SectionHeader title="More Channels" />
            <FlashList
              data={upNextChannels}
              keyExtractor={(c) => c.id}
              renderItem={({ item }) => (
                <UpNextChannelRow channel={item} onPress={() => handleSwitchChannel(item.id)} />
              )}
              contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
              style={{ flex: 1 }}
            />
          </View>
        </>
      )}
    </View>
  );
}
