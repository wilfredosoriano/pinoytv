import { getDb } from '@/lib/db/database';
import type { Channel } from '@/types/channel';

interface FavoriteRow {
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
  sort_order: number;
}

function mapFavoriteChannel(row: FavoriteRow): Channel {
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

export async function getFavorites(): Promise<Channel[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<FavoriteRow>(
    `SELECT channels.*, favorites.sort_order FROM favorites
     JOIN channels ON channels.id = favorites.channel_id
     ORDER BY favorites.sort_order ASC;`
  );
  return rows.map(mapFavoriteChannel);
}

export async function isFavorite(channelId: string): Promise<boolean> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ channel_id: string }>(
    'SELECT channel_id FROM favorites WHERE channel_id = ?;',
    [channelId]
  );
  return row != null;
}

export async function addFavorite(channelId: string): Promise<void> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ maxOrder: number | null }>(
    'SELECT MAX(sort_order) as maxOrder FROM favorites;'
  );
  const nextOrder = (row?.maxOrder ?? -1) + 1;
  await db.runAsync(
    `INSERT INTO favorites (channel_id, sort_order, added_at) VALUES (?, ?, ?)
     ON CONFLICT(channel_id) DO NOTHING;`,
    [channelId, nextOrder, Date.now()]
  );
}

export async function removeFavorite(channelId: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM favorites WHERE channel_id = ?;', [channelId]);
}

export async function reorderFavorites(orderedChannelIds: string[]): Promise<void> {
  const db = await getDb();
  await Promise.all(
    orderedChannelIds.map((channelId, index) =>
      db.runAsync('UPDATE favorites SET sort_order = ? WHERE channel_id = ?;', [index, channelId])
    )
  );
}
