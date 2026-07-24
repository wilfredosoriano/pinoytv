import { useEffect } from 'react';
import { AppState } from 'react-native';
import Constants from 'expo-constants';
import { useQueryClient } from '@tanstack/react-query';
import { checkForAppUpdate, checkFollowedStreamsLive } from '@/services/notificationChecks';
import { useSettingsStore } from '@/store/useSettingsStore';

const CHECK_INTERVAL_MS = 5 * 60 * 1000;

/**
 * Foreground-only polling for the in-app notification bell: no background task, no OS
 * notification permissions - just runs while the app is open (on mount, on a timer, and
 * whenever the app comes back to the foreground).
 */
export function useForegroundChecks(): void {
  const queryClient = useQueryClient();

  useEffect(() => {
    async function runChecks() {
      const { liveNotificationsEnabled } = useSettingsStore.getState().settings;
      if (liveNotificationsEnabled) {
        await checkFollowedStreamsLive().catch(() => {});
      }

      const currentVersion = Constants.expoConfig?.version ?? '0.0.0';
      await checkForAppUpdate(currentVersion).catch(() => {});

      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    }

    runChecks();
    const interval = setInterval(runChecks, CHECK_INTERVAL_MS);
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') runChecks();
    });

    return () => {
      clearInterval(interval);
      subscription.remove();
    };
  }, [queryClient]);
}
