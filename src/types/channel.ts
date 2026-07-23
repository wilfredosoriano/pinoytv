export type StreamStatus = 'live' | 'dead' | 'unknown';

export interface Channel {
  id: string;
  name: string;
  network: string | null;
  logoUrl: string | null;
  streamUrl: string;
  website: string | null;
  description: string | null;
  country: string;
  categoryId: string | null;
  isLive: boolean;
  lastChecked: number | null;
  sortName: string;
  updatedAt: number;
}
