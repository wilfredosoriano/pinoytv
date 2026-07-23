import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addFavorite, getFavorites, isFavorite, removeFavorite, reorderFavorites } from '@/services/favoritesRepository';

const FAVORITES_KEY = ['favorites'];

export function useFavorites() {
  return useQuery({ queryKey: FAVORITES_KEY, queryFn: getFavorites });
}

export function useIsFavorite(channelId: string | undefined) {
  return useQuery({
    queryKey: ['favorites', 'is', channelId],
    queryFn: () => isFavorite(channelId as string),
    enabled: !!channelId,
  });
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ channelId, isCurrentlyFavorite }: { channelId: string; isCurrentlyFavorite: boolean }) => {
      if (isCurrentlyFavorite) {
        await removeFavorite(channelId);
      } else {
        await addFavorite(channelId);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: FAVORITES_KEY });
    },
  });
}

export function useReorderFavorites() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderedChannelIds: string[]) => reorderFavorites(orderedChannelIds),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: FAVORITES_KEY });
    },
  });
}
