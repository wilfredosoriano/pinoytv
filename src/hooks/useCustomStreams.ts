import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  addCustomStream,
  getCustomStreamById,
  getCustomStreams,
  removeCustomStream,
  updateCustomStreamName,
} from '@/services/customStreamRepository';
import type { StreamPlatform } from '@/types/customStream';

export function useCustomStreams() {
  return useQuery({ queryKey: ['customStreams'], queryFn: getCustomStreams });
}

export function useCustomStream(id: string | undefined) {
  return useQuery({
    queryKey: ['customStreams', id],
    queryFn: () => getCustomStreamById(id as string),
    enabled: !!id,
  });
}

export function useAddCustomStream() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: { name: string; platform: StreamPlatform; identifier: string; category: string }) =>
      addCustomStream(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customStreams'] });
    },
  });
}

export function useRemoveCustomStream() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => removeCustomStream(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customStreams'] });
    },
  });
}

export function useRenameCustomStream() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, name }: { id: string; name: string }) => updateCustomStreamName(id, name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customStreams'] });
    },
  });
}
