import type { Channel, StreamStatus } from '@/types/channel';

const DEFAULT_TIMEOUT_MS = 8000;
const PROBE_CONCURRENCY = 5;

export async function probeStream(url: string, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<StreamStatus> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let res = await fetch(url, { method: 'HEAD', signal: controller.signal });
    if (res.status === 405 || res.status === 501) {
      // Some HLS/CDN origins don't support HEAD — retry with a ranged GET.
      res = await fetch(url, {
        method: 'GET',
        headers: { Range: 'bytes=0-1024' },
        signal: controller.signal,
      });
    }
    return res.ok || res.status === 206 ? 'live' : 'dead';
  } catch {
    return 'dead';
  } finally {
    clearTimeout(timeout);
  }
}

export async function probeAllChannels(
  channels: Channel[],
  onProgress?: (done: number, total: number) => void
): Promise<Map<string, StreamStatus>> {
  const results = new Map<string, StreamStatus>();
  let done = 0;
  let cursor = 0;

  async function worker() {
    while (cursor < channels.length) {
      const channel = channels[cursor++];
      const status = await probeStream(channel.streamUrl);
      results.set(channel.id, status);
      done++;
      onProgress?.(done, channels.length);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(PROBE_CONCURRENCY, channels.length) }, () => worker())
  );

  return results;
}
