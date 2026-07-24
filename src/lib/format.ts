/** Formats a large count like YouTube does, e.g. 18100000 -> "18.1M". */
export function formatCompactCount(n: number): string {
  if (n >= 1_000_000) {
    const value = n / 1_000_000;
    return `${value % 1 === 0 ? value.toFixed(0) : value.toFixed(1)}M`;
  }
  if (n >= 1_000) {
    const value = n / 1_000;
    return `${value % 1 === 0 ? value.toFixed(0) : value.toFixed(1)}K`;
  }
  return `${n}`;
}

/** Formats a timestamp as a short relative time, e.g. "Just now", "5m ago", "3h ago", "2d ago". */
export function formatRelativeTime(timestampMs: number): string {
  const diffSeconds = Math.floor((Date.now() - timestampMs) / 1000);
  if (diffSeconds < 60) return 'Just now';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}
