export type StreamPlatform = 'youtube';

export interface CustomStream {
  id: string;
  name: string;
  platform: StreamPlatform;
  identifier: string;
  category: string;
  createdAt: number;
  lastKnownLive: boolean;
}
