import { isYouTubeChannelId } from '@/lib/youtube';
import { checkChannelLive } from './youtubeApiClient';
import { getCustomStreams, setCustomStreamLastKnownLive } from './customStreamRepository';
import { addNotification, hasNotificationWithDedupeKey } from './notificationRepository';

export const GITHUB_REPO = 'wilfredosoriano/pinoytv';
export const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_REPO}/releases/latest`;

/**
 * Only channel-lookup streams have a "live" concept to poll - direct video links have no
 * live status to check, so they're excluded here. Runs in the foreground only (app
 * open/foregrounded) - no background task, no OS notification permissions.
 */
export async function checkFollowedStreamsLive(): Promise<void> {
  const streams = await getCustomStreams();
  const channelStreams = streams.filter((s) => isYouTubeChannelId(s.identifier));

  for (const stream of channelStreams) {
    let isLive: boolean;
    try {
      isLive = (await checkChannelLive(stream.identifier)).isLive;
    } catch {
      continue;
    }

    if (isLive && !stream.lastKnownLive) {
      await addNotification({
        type: 'stream_live',
        title: `${stream.name} is live`,
        body: 'Tap to watch now.',
        streamId: stream.id,
      });
    }

    if (isLive !== stream.lastKnownLive) {
      await setCustomStreamLastKnownLive(stream.id, isLive);
    }
  }
}

function parseVersion(v: string): number[] {
  return v
    .trim()
    .replace(/^v/i, '')
    .split('.')
    .map((n) => parseInt(n, 10) || 0);
}

function isNewerVersion(remote: string, local: string): boolean {
  const r = parseVersion(remote);
  const l = parseVersion(local);
  for (let i = 0; i < Math.max(r.length, l.length); i++) {
    const rv = r[i] ?? 0;
    const lv = l[i] ?? 0;
    if (rv !== lv) return rv > lv;
  }
  return false;
}

/**
 * Checks the GitHub repo's latest release against the running app version. This project isn't
 * published to an app store, so "checking for updates" just means comparing against whatever
 * release the repo owner tags and pointing back at the releases page to download it.
 */
export async function checkForAppUpdate(currentVersion: string): Promise<void> {
  let latestTag: string | undefined;
  let releaseUrl: string | undefined;

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    if (!res.ok) return;
    const data = await res.json();
    latestTag = data.tag_name;
    releaseUrl = data.html_url;
  } catch {
    return;
  }

  if (!latestTag || !releaseUrl || !isNewerVersion(latestTag, currentVersion)) return;

  const dedupeKey = `app_update-${latestTag}`;
  if (await hasNotificationWithDedupeKey(dedupeKey)) return;

  await addNotification({
    type: 'app_update',
    title: `Pinoy TV ${latestTag} is available`,
    body: 'Visit Settings to download the update.',
    url: releaseUrl,
    dedupeKey,
  });
}
