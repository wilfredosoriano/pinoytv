export type StreamPlatform = 'youtube' | 'facebook';

export interface CustomStream {
  id: string;
  name: string;
  platform: StreamPlatform;
  identifier: string;
  createdAt: number;
}
