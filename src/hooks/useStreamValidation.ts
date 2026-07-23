import { useMutation, useQueryClient } from '@tanstack/react-query';
import { probeAllChannels } from '@/services/streamValidator';
import { getAllChannels, updateStreamStatuses } from '@/services/channelRepository';

export function useValidateStreams() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const channels = await getAllChannels();
      const statuses = await probeAllChannels(channels);
      await updateStreamStatuses(statuses);
      return statuses;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['channels'] });
    },
  });
}
