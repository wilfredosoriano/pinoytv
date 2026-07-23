import { useQuery } from '@tanstack/react-query';
import { findLiveVideoId } from '@/services/youtubeApiClient';

/** Resolves the video ID of a YouTube channel's current live broadcast, or null if it isn't live. */
export function useYoutubeLiveVideoId(channelId: string | undefined) {
  return useQuery({
    queryKey: ['youtubeLive', channelId],
    queryFn: () => findLiveVideoId(channelId as string),
    enabled: !!channelId,
    staleTime: 1000 * 60, // 1 min - avoid burning API quota on rapid re-checks
    retry: 1,
  });
}
