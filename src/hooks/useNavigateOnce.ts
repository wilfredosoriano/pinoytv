import { useCallback, useRef } from 'react';

const REENTRY_GUARD_MS = 1000;

/**
 * Guards against double-tap/double-click firing the same navigation twice before the
 * first push has unmounted the current screen (e.g. two Player screens stacking and
 * both playing the same stream, causing audio echo).
 */
export function useNavigateOnce() {
  const lockedRef = useRef(false);

  return useCallback((action: () => void) => {
    if (lockedRef.current) return;
    lockedRef.current = true;
    action();
    setTimeout(() => {
      lockedRef.current = false;
    }, REENTRY_GUARD_MS);
  }, []);
}
