const YOUTUBE_API_KEY = process.env.EXPO_PUBLIC_YOUTUBE_API_KEY;
const SEARCH_URL = 'https://www.googleapis.com/youtube/v3/search';

export interface LiveCheckResult {
  videoId: string | null;
  /** Raw request/response info, shown in the UI to make remote debugging possible without terminal access. */
  debug: {
    requestUrl: string;
    status: number;
    totalResults: number | null;
    rawBody: string;
  };
}

/**
 * Uses the YouTube Data API to find the video ID of a channel's current live broadcast.
 * videoId is null only when the API call succeeds and confirms nothing is live - any failure
 * (missing key, network error, API error) throws instead, so the UI can tell the two apart.
 */
export async function findLiveVideoId(channelId: string): Promise<LiveCheckResult> {
  if (!YOUTUBE_API_KEY) {
    throw new Error('EXPO_PUBLIC_YOUTUBE_API_KEY is not set - restart the dev server after adding it to .env');
  }

  const params = new URLSearchParams({
    part: 'snippet',
    channelId,
    eventType: 'live',
    type: 'video',
    key: YOUTUBE_API_KEY,
  });
  const requestUrl = `${SEARCH_URL}?${params.toString()}`;

  const res = await fetch(requestUrl);
  const rawBody = await res.text();

  if (!res.ok) {
    throw new Error(`YouTube API request failed (${res.status}): ${rawBody.slice(0, 300)}`);
  }

  const data = JSON.parse(rawBody);
  return {
    videoId: data.items?.[0]?.id?.videoId ?? null,
    debug: {
      requestUrl: requestUrl.replace(YOUTUBE_API_KEY, '***'),
      status: res.status,
      totalResults: data.pageInfo?.totalResults ?? null,
      rawBody: rawBody.slice(0, 500),
    },
  };
}
