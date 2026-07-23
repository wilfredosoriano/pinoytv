import { getDb } from '@/lib/db/database';
import type { Channel } from '@/types/channel';

const MAX_ENTRIES = 20;

interface RecentRow {
  id: string;
  name: string;
  network: string | null;
  logo_url: string | null;
  stream_url: string;
  website: string | null;
  description: string | null;
  country: string;
  category_id: string | null;
  is_live: number;
  last_checked: number | null;
  sort_name: string | null;
  updated_at: number;
}

function mapChannel(row: RecentRow): Channel {
  return {
    id: row.id,
    name: row.name,
    network: row.network,
    logoUrl: row.logo_url,
    streamUrl: row.stream_url,
    website: row.website,
    description: row.description,
    country: row.country,
    categoryId: row.category_id,
    isLive: row.is_live === 1,
    lastChecked: row.last_checked,
    sortName: row.sort_name ?? row.name.toUpperCase(),
    updatedAt: row.updated_at,
  };
}

export async function getRecentlyWatched(): Promise<Channel[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<RecentRow>(
    `SELECT channels.* FROM recently_watched
     JOIN channels ON channels.id = recently_watched.channel_id
     ORDER BY recently_watched.watched_at DESC
     LIMIT ?;`,
    [MAX_ENTRIES]
  );
  return rows.map(mapChannel);
}

export async function recordWatched(channelId: string): Promise<void> {
  const db = await getDb();
  await db.runAsync(
    `INSERT INTO recently_watched (channel_id, watched_at) VALUES (?, ?)
     ON CONFLICT(channel_id) DO UPDATE SET watched_at = excluded.watched_at;`,
    [channelId, Date.now()]
  );
  await db.runAsync(
    `DELETE FROM recently_watched WHERE channel_id NOT IN (
       SELECT channel_id FROM recently_watched ORDER BY watched_at DESC LIMIT ?
     );`,
    [MAX_ENTRIES]
  );
}
