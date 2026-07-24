import { isYouTubeChannelId } from '@/lib/youtube';

const YOUTUBE_API_KEY = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;
const API_BASE = 'https://www.googleapis.com/youtube/v3';

export interface ChannelLiveStatus {
  videoId: string | null;
  title: string | null;
  isLive: boolean;
  /** Raw request/response info, shown in the UI to make remote debugging possible without terminal access. */
  debug: {
    uploadsPlaylistId: string | null;
    rawBody: string;
  };
}

function requireApiKey(): string {
  if (!YOUTUBE_API_KEY) {
    throw new Error('EXPO_PUBLIC_YOUTUBE_API_KEY is not set - restart the dev server after adding it to .env');
  }
  return YOUTUBE_API_KEY;
}

export interface ChannelSummary {
  avatarUrl: string | null;
  subscriberCount: number | null;
}

/**
 * Fetches a channel's profile picture and subscriber count. 1 API unit per call - both come
 * from the same channels.list request, since cost is per-call, not per-field requested.
 */
export async function getChannelSummary(channelId: string): Promise<ChannelSummary> {
  const apiKey = requireApiKey();

  const res = await fetch(
    `${API_BASE}/channels?part=snippet,statistics&id=${encodeURIComponent(channelId)}&key=${apiKey}`
  );
  if (!res.ok) return { avatarUrl: null, subscriberCount: null };

  const data = await res.json();
  const item = data.items?.[0];
  const thumbnails = item?.snippet?.thumbnails;
  const avatarUrl = thumbnails?.default?.url ?? thumbnails?.medium?.url ?? thumbnails?.high?.url ?? null;
  const subscriberCount =
    item?.statistics?.hiddenSubscriberCount || item?.statistics?.subscriberCount == null
      ? null
      : Number(item.statistics.subscriberCount);

  return { avatarUrl, subscriberCount };
}

async function resolveChannelIdByParam(param: 'forHandle' | 'forUsername', value: string): Promise<string | null> {
  const apiKey = requireApiKey();
  const res = await fetch(`${API_BASE}/channels?part=id&${param}=${encodeURIComponent(value)}&key=${apiKey}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data.items?.[0]?.id ?? null;
}

export type ChannelResolution =
  | { kind: 'channel'; channelId: string }
  | { kind: 'not-a-channel' }
  | { kind: 'unresolved' };

/**
 * Accepts anything a user might paste for a YouTube channel - a bare channel ID, a
 * /channel/UC... link, an @handle link (or bare @handle), or a legacy /user/ link - and
 * resolves it to the canonical channel ID. Video links are passed through as "not-a-channel"
 * so the caller can keep treating them as a direct video reference instead.
 */
export async function resolveYoutubeChannelInput(input: string): Promise<ChannelResolution> {
  const trimmed = input.trim();

  if (isYouTubeChannelId(trimmed)) {
    return { kind: 'channel', channelId: trimmed };
  }

  const videoPatterns = [
    /youtu\.be\//,
    /youtube\.com\/watch\?/,
    /youtube\.com\/live\//,
    /youtube\.com\/embed\//,
    /youtube\.com\/shorts\//,
  ];
  if (videoPatterns.some((re) => re.test(trimmed))) {
    return { kind: 'not-a-channel' };
  }

  const channelUrlMatch = trimmed.match(/youtube\.com\/channel\/(UC[a-zA-Z0-9_-]{22})/);
  if (channelUrlMatch) {
    return { kind: 'channel', channelId: channelUrlMatch[1] };
  }

  const handleMatch = trimmed.match(/youtube\.com\/@([a-zA-Z0-9._-]+)/) ?? trimmed.match(/^@([a-zA-Z0-9._-]+)$/);
  if (handleMatch) {
    const channelId = await resolveChannelIdByParam('forHandle', handleMatch[1]);
    return channelId ? { kind: 'channel', channelId } : { kind: 'unresolved' };
  }

  // Legacy vanity URL - not guaranteed to match the handle, but often does; best effort.
  const customMatch = trimmed.match(/youtube\.com\/c\/([a-zA-Z0-9._-]+)/);
  if (customMatch) {
    const channelId = await resolveChannelIdByParam('forHandle', customMatch[1]);
    return channelId ? { kind: 'channel', channelId } : { kind: 'unresolved' };
  }

  const userMatch = trimmed.match(/youtube\.com\/user\/([a-zA-Z0-9._-]+)/);
  if (userMatch) {
    const channelId = await resolveChannelIdByParam('forUsername', userMatch[1]);
    return channelId ? { kind: 'channel', channelId } : { kind: 'unresolved' };
  }

  return { kind: 'not-a-channel' };
}

/**
 * Checks whether a channel is live right now, by finding its latest uploaded video (a live
 * broadcast is itself just the channel's latest "upload") and checking that one video's
 * liveStreamingDetails. Uses channels.list + playlistItems.list + videos.list (1 unit each =
 * 3 total) instead of search.list's eventType=live (100 units).
 */
export async function checkChannelLive(channelId: string): Promise<ChannelLiveStatus> {
  const apiKey = requireApiKey();

  const channelsRes = await fetch(
    `${API_BASE}/channels?part=contentDetails&id=${encodeURIComponent(channelId)}&key=${apiKey}`
  );
  const channelsBody = await channelsRes.text();
  if (!channelsRes.ok) {
    throw new Error(`YouTube API request failed (${channelsRes.status}): ${channelsBody.slice(0, 300)}`);
  }
  const channelsData = JSON.parse(channelsBody);
  const uploadsPlaylistId = channelsData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads ?? null;

  if (!uploadsPlaylistId) {
    return {
      videoId: null,
      title: null,
      isLive: false,
      debug: { uploadsPlaylistId: null, rawBody: channelsBody.slice(0, 500) },
    };
  }

  const playlistRes = await fetch(
    `${API_BASE}/playlistItems?part=snippet,contentDetails&playlistId=${encodeURIComponent(uploadsPlaylistId)}&maxResults=1&key=${apiKey}`
  );
  const playlistBody = await playlistRes.text();
  if (!playlistRes.ok) {
    throw new Error(`YouTube API request failed (${playlistRes.status}): ${playlistBody.slice(0, 300)}`);
  }
  const playlistData = JSON.parse(playlistBody);
  const item = playlistData.items?.[0];
  const videoId = item?.contentDetails?.videoId ?? null;
  const title = item?.snippet?.title ?? null;

  if (!videoId) {
    return {
      videoId: null,
      title: null,
      isLive: false,
      debug: { uploadsPlaylistId, rawBody: playlistBody.slice(0, 500) },
    };
  }

  const videoRes = await fetch(
    `${API_BASE}/videos?part=liveStreamingDetails&id=${encodeURIComponent(videoId)}&key=${apiKey}`
  );
  const videoBody = await videoRes.text();
  if (!videoRes.ok) {
    throw new Error(`YouTube API request failed (${videoRes.status}): ${videoBody.slice(0, 300)}`);
  }
  const videoData = JSON.parse(videoBody);
  const liveDetails = videoData.items?.[0]?.liveStreamingDetails;
  const isLive = !!liveDetails?.actualStartTime && !liveDetails?.actualEndTime;

  return {
    videoId: isLive ? videoId : null,
    title: isLive ? title : null,
    isLive,
    debug: { uploadsPlaylistId, rawBody: videoBody.slice(0, 500) },
  };
}
