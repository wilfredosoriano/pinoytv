export type NotificationType = 'stream_live' | 'app_update';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  body: string | null;
  streamId: string | null;
  url: string | null;
  isRead: boolean;
  createdAt: number;
}
