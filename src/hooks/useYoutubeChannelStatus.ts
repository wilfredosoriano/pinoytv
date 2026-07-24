import { useQuery } from '@tanstack/react-query';
import { checkChannelLive } from '@/services/youtubeApiClient';

/** Resolves whether a YouTube channel is live right now, and the video ID if so. */
export function useYoutubeChannelStatus(channelId: string | undefined) {
  return useQuery({
    queryKey: ['youtubeChannelStatus', channelId],
    queryFn: () => checkChannelLive(channelId as string),
    enabled: !!channelId,
    staleTime: 1000 * 60, // 1 min - short enough to catch a channel going live soon after it starts
    retry: 1,
  });
}
