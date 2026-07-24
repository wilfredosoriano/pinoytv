/** A YouTube channel ID always looks like "UC" + 22 more characters. */
export function isYouTubeChannelId(input: string): boolean {
  return /^UC[a-zA-Z0-9_-]{22}$/.test(input.trim());
}
