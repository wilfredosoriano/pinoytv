import type { IptvOrgCategory, IptvOrgChannel } from '@/types/iptvOrg';

const PH_M3U_URL = 'https://iptv-org.github.io/iptv/countries/ph.m3u';
const CHANNELS_JSON_URL = 'https://iptv-org.github.io/api/channels.json';
const CATEGORIES_JSON_URL = 'https://iptv-org.github.io/api/categories.json';

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed (${res.status}): ${url}`);
  return res.text();
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed (${res.status}): ${url}`);
  return res.json();
}

export function fetchPhPlaylist(): Promise<string> {
  return fetchText(PH_M3U_URL);
}

export async function fetchChannelsMeta(): Promise<IptvOrgChannel[]> {
  const all = await fetchJson<IptvOrgChannel[]>(CHANNELS_JSON_URL);
  return all.filter((c) => c.country === 'PH');
}

export function fetchCategoriesMeta(): Promise<IptvOrgCategory[]> {
  return fetchJson<IptvOrgCategory[]>(CATEGORIES_JSON_URL);
}
