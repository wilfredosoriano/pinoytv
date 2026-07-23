import { getDb } from '@/lib/db/database';
import type { Channel, StreamStatus } from '@/types/channel';
import type { Category } from '@/types/category';

interface ChannelRow {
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

interface CategoryRow {
  id: string;
  name: string;
  channel_count: number;
  updated_at: number;
}

function mapChannel(row: ChannelRow): Channel {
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

function mapCategory(row: CategoryRow): Category {
  return {
    id: row.id,
    name: row.name,
    channelCount: row.channel_count,
    updatedAt: row.updated_at,
  };
}

export async function upsertCategories(categories: Category[]): Promise<void> {
  const db = await getDb();
  for (const c of categories) {
    await db.runAsync(
      `INSERT INTO categories (id, name, channel_count, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET name = excluded.name, channel_count = excluded.channel_count, updated_at = excluded.updated_at;`,
      [c.id, c.name, c.channelCount, c.updatedAt]
    );
  }
}

export async function upsertChannels(channels: Channel[]): Promise<void> {
  const db = await getDb();
  for (const c of channels) {
    await db.runAsync(
      `INSERT INTO channels (id, name, network, logo_url, stream_url, website, description, country, category_id, is_live, last_checked, sort_name, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         name = excluded.name, network = excluded.network, logo_url = excluded.logo_url,
         stream_url = excluded.stream_url, website = excluded.website, description = excluded.description,
         country = excluded.country, category_id = excluded.category_id, sort_name = excluded.sort_name,
         updated_at = excluded.updated_at;`,
      [
        c.id,
        c.name,
        c.network,
        c.logoUrl,
        c.streamUrl,
        c.website,
        c.description,
        c.country,
        c.categoryId,
        c.isLive ? 1 : 0,
        c.lastChecked,
        c.sortName,
        c.updatedAt,
      ]
    );
  }
}

export async function refreshCategoryCounts(): Promise<void> {
  const db = await getDb();
  await db.execAsync(`
    UPDATE categories SET channel_count = (
      SELECT COUNT(*) FROM channels WHERE channels.category_id = categories.id
    );
  `);
}

export async function getAllChannels(): Promise<Channel[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<ChannelRow>('SELECT * FROM channels ORDER BY sort_name ASC;');
  return rows.map(mapChannel);
}

export async function getChannelById(id: string): Promise<Channel | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<ChannelRow>('SELECT * FROM channels WHERE id = ?;', [id]);
  return row ? mapChannel(row) : null;
}

export async function getChannelsByCategory(categoryId: string): Promise<Channel[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<ChannelRow>(
    'SELECT * FROM channels WHERE category_id = ? ORDER BY sort_name ASC;',
    [categoryId]
  );
  return rows.map(mapChannel);
}

export async function searchChannels(query: string): Promise<Channel[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<ChannelRow>(
    `SELECT * FROM channels WHERE name LIKE ? OR network LIKE ? ORDER BY sort_name ASC;`,
    [`%${query}%`, `%${query}%`]
  );
  return rows.map(mapChannel);
}

/** No real popularity metric is available from IPTV-org; approximates "Popular" with a stable name-ordered slice. */
export async function getPopularChannels(limit = 10): Promise<Channel[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<ChannelRow>(
    'SELECT * FROM channels ORDER BY sort_name ASC LIMIT ?;',
    [limit]
  );
  return rows.map(mapChannel);
}

export async function getAllCategories(): Promise<Category[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<CategoryRow>('SELECT * FROM categories ORDER BY name ASC;');
  return rows.map(mapCategory);
}

export async function updateStreamStatuses(statuses: Map<string, StreamStatus>): Promise<void> {
  const db = await getDb();
  const now = Date.now();
  for (const [channelId, status] of statuses) {
    await db.runAsync('UPDATE channels SET is_live = ?, last_checked = ? WHERE id = ?;', [
      status === 'live' ? 1 : 0,
      now,
      channelId,
    ]);
  }
}
