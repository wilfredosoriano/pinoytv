import { getDb } from '@/lib/db/database';
import type { AppNotification, NotificationType } from '@/types/notification';

interface NotificationRow {
  id: string;
  type: string;
  title: string;
  body: string | null;
  stream_id: string | null;
  url: string | null;
  is_read: number;
  created_at: number;
}

function mapNotification(row: NotificationRow): AppNotification {
  return {
    id: row.id,
    type: row.type as NotificationType,
    title: row.title,
    body: row.body,
    streamId: row.stream_id,
    url: row.url,
    isRead: !!row.is_read,
    createdAt: row.created_at,
  };
}

export async function getNotifications(): Promise<AppNotification[]> {
  const db = await getDb();
  const rows = await db.getAllAsync<NotificationRow>('SELECT * FROM notifications ORDER BY created_at DESC;');
  return rows.map(mapNotification);
}

export async function addNotification(input: {
  type: NotificationType;
  title: string;
  body?: string | null;
  streamId?: string | null;
  url?: string | null;
  dedupeKey?: string | null;
}): Promise<void> {
  const db = await getDb();
  const id = `${input.type}-${Date.now()}`;
  await db.runAsync(
    'INSERT INTO notifications (id, type, title, body, stream_id, url, dedupe_key, is_read, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?);',
    [
      id,
      input.type,
      input.title,
      input.body ?? null,
      input.streamId ?? null,
      input.url ?? null,
      input.dedupeKey ?? null,
      Date.now(),
    ]
  );
}

export async function hasNotificationWithDedupeKey(dedupeKey: string): Promise<boolean> {
  const db = await getDb();
  const row = await db.getFirstAsync<{ id: string }>('SELECT id FROM notifications WHERE dedupe_key = ?;', [
    dedupeKey,
  ]);
  return !!row;
}

export async function markNotificationRead(id: string): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE notifications SET is_read = 1 WHERE id = ?;', [id]);
}

export async function markAllNotificationsRead(): Promise<void> {
  const db = await getDb();
  await db.runAsync('UPDATE notifications SET is_read = 1 WHERE is_read = 0;');
}
