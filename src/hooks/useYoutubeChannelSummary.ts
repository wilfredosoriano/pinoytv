import { useQuery } from '@tanstack/react-query';
import { getChannelSummary } from '@/services/youtubeApiClient';

/** Resolves a YouTube channel's profile picture and subscriber count. Cached long since these rarely change. */
export function useYoutubeChannelSummary(channelId: string | undefined) {
  return useQuery({
    queryKey: ['youtubeChannelSummary', channelId],
    queryFn: () => getChannelSummary(channelId as string),
    enabled: !!channelId,
    staleTime: 1000 * 60 * 60 * 24, // 24h
    retry: 1,
  });
}
