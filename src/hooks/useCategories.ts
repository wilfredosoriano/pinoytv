import { useQuery } from '@tanstack/react-query';
import { getAllCategories } from '@/services/channelRepository';

export function useCategories() {
  return useQuery({ queryKey: ['categories'], queryFn: getAllCategories });
}
