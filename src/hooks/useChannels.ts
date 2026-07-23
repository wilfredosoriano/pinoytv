import { useQuery } from '@tanstack/react-query';
import {
  getAllChannels,
  getChannelById,
  getChannelsByCategory,
  getPopularChannels,
  searchChannels,
} from '@/services/channelRepository';

export function useAllChannels() {
  return useQuery({ queryKey: ['channels'], queryFn: getAllChannels });
}

export function useChannel(id: string | undefined) {
  return useQuery({
    queryKey: ['channels', id],
    queryFn: () => getChannelById(id as string),
    enabled: !!id,
  });
}

export function useChannelsByCategory(categoryId: string | undefined) {
  return useQuery({
    queryKey: ['channels', 'category', categoryId],
    queryFn: () => getChannelsByCategory(categoryId as string),
    enabled: !!categoryId,
  });
}

export function useChannelSearch(query: string) {
  return useQuery({
    queryKey: ['channels', 'search', query],
    queryFn: () => searchChannels(query),
    enabled: query.trim().length > 0,
  });
}

export function usePopularChannels(limit = 10) {
  return useQuery({ queryKey: ['channels', 'popular', limit], queryFn: () => getPopularChannels(limit) });
}
