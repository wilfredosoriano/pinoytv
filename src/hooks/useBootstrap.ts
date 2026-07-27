import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchCategoriesMeta, fetchChannelsMeta, fetchPhPlaylist } from '@/services/iptvOrgClient';
import { parseM3u } from '@/services/m3uParser';
import { upsertCategories, upsertChannels, refreshCategoryCounts } from '@/services/channelRepository';
import type { IptvOrgCategory, IptvOrgChannel } from '@/types/iptvOrg';
import type { Channel } from '@/types/channel';
import type { Category } from '@/types/category';

function baseChannelId(tvgId: string | undefined, fallbackName: string): string {
  if (tvgId) return tvgId.split('@')[0];
  return fallbackName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function slugifyGroupTitle(groupTitle: string | undefined): string {
  if (!groupTitle || groupTitle.toLowerCase() === 'undefined') return 'general';
  return groupTitle.toLowerCase().replace(/\s+/g, '-');
}

/** Strips the resolution/availability suffix M3U display names carry, e.g. "A2Z (480p) [Not 24/7]" -> "A2Z". */
function cleanDisplayName(name: string): string {
  return name.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s*\[.*?\]\s*/g, ' ').trim();
}

/**
 * A handful of internationally licensed channels the user specifically requested that aren't part of
 * IPTV-org's PH country playlist. Sourced from IPTV-org's own global catalog (same vetting as the rest
 * of the app's data) since no PH-specific feed exists for them.
 */
const SUPPLEMENTAL_CHANNELS: Omit<Channel, 'updatedAt'>[] = [
  {
    id: 'NBATV.us',
    name: 'NBA TV',
    network: 'National Basketball Association',
    logoUrl: null,
    streamUrl: 'https://cdn1.ayitistream.com/NBATV/index.m3u8',
    website: 'http://www.nba.com/nba_tv/',
    description: 'NBA TV is a sports channel operated by the National Basketball Association.',
    country: 'US',
    categoryId: 'sports',
    isLive: false,
    lastChecked: null,
    sortName: 'NBA TV',
  },
  {
    id: 'DisneyChannel.us',
    name: 'Disney Channel',
    network: 'Disney Channels',
    logoUrl: null,
    streamUrl: 'https://gpuserver3.tier1streams.com/Disney_Channel_HD/index.m3u8',
    website: 'https://www.disney.com/',
    description: 'Disney Channel is a kids channel operated by The Walt Disney Company.',
    country: 'US',
    categoryId: 'kids',
    isLive: false,
    lastChecked: null,
    sortName: 'DISNEY CHANNEL',
  },
  {
    id: 'KBSWorld.kr',
    name: 'KBS World',
    network: 'Korean Broadcasting System',
    logoUrl: null,
    streamUrl: 'http://31.148.48.15/KBS_World/index.m3u8',
    website: 'http://world.kbs.co.kr/',
    description: 'KBS World is South Korea\'s international channel, broadcasting Korean dramas and variety shows with English subtitles.',
    country: 'KR',
    categoryId: 'entertainment',
    isLive: false,
    lastChecked: null,
    sortName: 'KBS WORLD',
  },
  {
    id: 'CCTVTheFirstTheater.cn',
    name: 'CCTV-The First Theater',
    network: 'China Central Television',
    logoUrl: null,
    streamUrl: 'http://38.75.136.137:98/gslb/dsdqpub/dyjc.m3u8?auth=testpub',
    website: null,
    description: 'CCTV-The First Theater is China\'s dedicated drama channel, broadcasting Chinese TV dramas. No English subtitles.',
    country: 'CN',
    categoryId: 'entertainment',
    isLive: false,
    lastChecked: null,
    sortName: 'CCTV THE FIRST THEATER',
  },
];

async function buildChannelsAndCategories(): Promise<{ channels: Channel[]; categories: Category[] }> {
  const [playlistText, channelsMeta, categoriesMeta] = await Promise.all([
    fetchPhPlaylist(),
    fetchChannelsMeta(),
    fetchCategoriesMeta(),
  ]);

  const entries = parseM3u(playlistText);
  const metaById = new Map<string, IptvOrgChannel>(channelsMeta.map((c) => [c.id, c]));
  const categoryNameById = new Map<string, string>(categoriesMeta.map((c) => [c.id, c.name]));

  const now = Date.now();
  const channels: Channel[] = [];
  const categoryIds = new Set<string>();

  for (const entry of entries) {
    const id = baseChannelId(entry.tvgId, entry.name);
    const meta = metaById.get(id);
    const categoryId = meta?.categories?.[0] ?? slugifyGroupTitle(entry.groupTitle);
    categoryIds.add(categoryId);

    const name = meta?.name ?? cleanDisplayName(entry.name);
    const network = meta?.owners?.[0] ?? meta?.network ?? null;

    channels.push({
      id,
      name,
      network,
      logoUrl: entry.tvgLogo ?? null,
      streamUrl: entry.url,
      website: meta?.website ?? null,
      description: `${name} is a Philippine ${categoryNameById.get(categoryId) ?? categoryId} channel${network ? ` operated by ${network}` : ''}.`,
      country: 'PH',
      categoryId,
      isLive: false,
      lastChecked: null,
      sortName: name.toUpperCase(),
      updatedAt: now,
    });
  }

  for (const supplemental of SUPPLEMENTAL_CHANNELS) {
    categoryIds.add(supplemental.categoryId as string);
    channels.push({ ...supplemental, updatedAt: now });
  }

  const categories: Category[] = Array.from(categoryIds).map((id) => ({
    id,
    name: categoryNameById.get(id) ?? id.replace(/-/g, ' '),
    channelCount: 0,
    updatedAt: now,
  }));

  return { channels, categories };
}

export async function runBootstrap(): Promise<void> {
  const { channels, categories } = await buildChannelsAndCategories();

  await upsertCategories(categories);
  await upsertChannels(channels);
  await refreshCategoryCounts();
}

export function useBootstrap() {
  return useQuery({
    queryKey: ['bootstrap'],
    queryFn: async () => {
      await runBootstrap();
      return true;
    },
    staleTime: 1000 * 60 * 60 * 6, // 6h — re-running is idempotent but no need to hit the network every launch
    retry: 1,
  });
}

const MIN_REFRESH_DURATION_MS = 1200; // keeps the refresh banner visible long enough to notice

/** Manual "refresh channels" action — re-runs the same fetch/parse/upsert pipeline on demand. */
export function useRefreshChannels() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const startedAt = Date.now();
      await runBootstrap();
      const elapsed = Date.now() - startedAt;
      if (elapsed < MIN_REFRESH_DURATION_MS) {
        await new Promise((resolve) => setTimeout(resolve, MIN_REFRESH_DURATION_MS - elapsed));
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['channels'] });
      queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
}
