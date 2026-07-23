import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getRecentlyWatched, recordWatched } from '@/services/recentlyWatchedRepository';

const RECENTLY_WATCHED_KEY = ['recentlyWatched'];

export function useRecentlyWatched() {
  return useQuery({ queryKey: RECENTLY_WATCHED_KEY, queryFn: getRecentlyWatched });
}

export function useRecordWatched() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (channelId: string) => recordWatched(channelId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: RECENTLY_WATCHED_KEY });
    },
  });
}
