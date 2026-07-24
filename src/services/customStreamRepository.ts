import { getDb } from '@/lib/db/database';
import type { CustomStream, StreamPlatform } from '@/types/customStream';

interface CustomStreamRow {
  id: string;
  name: string;
  platform: string;
  identifier: string;
  category: string;
  created_at: number;
  last_known_live: number;
}

function mapCustomStream(row: CustomStreamRow): CustomStream {
  return {
    id: row.id,
    name: row.name,
    platform: row.platform as StreamPlatform,
    identifier: row.identifier,
    category: row.category,
    createdAt: row.created_at,
    lastKnownLive: !!row.last_known_live,
  };
}

export async function getCustomStreams(): Promise<CustomStream[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<CustomStreamRow>(
    'SELECT * FROM custom_streams ORDER BY created_at DESC;'
  );
  return rows.map(mapCustomStream);
}

export async function getCustomStreamById(id: string): Promise<CustomStream | null> {
  const db = await getDb();
  const row = await db.getFirstAsync<CustomStreamRow>(
    'SELECT * FROM custom_streams WHERE id = ?;',
    [id]
  );
  return row ? mapCustomStream(row) : null;
}

export async function addCustomStream(input: {
  name: string;
  platform: StreamPlatform;
  identifier: string;
  category: string;
}): Promise<void> {
  const db = await getDb();
  const id = `${input.platform}-${Date.now()}`;
  await db.runAsync(
    'INSERT INTO custom_streams (id, name, platform, identifier, category, created_at) VALUES (?, ?, ?, ?, ?, ?);',
    [id, input.name, input.platform, input.identifier, input.category, Date.now()]
  );
}

export async function removeCustomStream(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('DELETE FROM custom_streams WHERE id = ?;', [id]);
}

export async function setCustomStreamLastKnownLive(id: string, isLive: boolean): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE custom_streams SET last_known_live = ? WHERE id = ?;', [isLive ? 1 : 0, id]);
}

export async function updateCustomStreamName(id: string, name: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE custom_streams SET name = ? WHERE id = ?;', [name, id]);
}
