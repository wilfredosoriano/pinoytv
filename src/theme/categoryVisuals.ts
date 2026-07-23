import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';
import { colors } from './theme';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

const ICON_BY_CATEGORY: Record<string, IoniconName> = {
  all: 'apps',
  general: 'tv',
  news: 'newspaper',
  entertainment: 'film',
  sports: 'trophy',
  religious: 'book',
  kids: 'happy',
  music: 'musical-notes',
  business: 'briefcase',
  education: 'school',
  movies: 'videocam',
  travel: 'airplane',
  documentary: 'albums',
  comedy: 'happy-outline',
  lifestyle: 'shirt',
  shop: 'cart',
  animation: 'color-palette',
  family: 'people',
  legislative: 'business',
  series: 'albums-outline',
  classic: 'time',
};

const TINT_BY_CATEGORY: Record<string, keyof typeof colors.category> = {
  all: 'all',
  general: 'all',
  news: 'news',
  entertainment: 'entertainment',
  sports: 'sports',
  religious: 'religious',
  kids: 'kids',
  music: 'music',
};

const TINT_CYCLE = Object.keys(colors.category) as Array<keyof typeof colors.category>;

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function getCategoryIcon(categoryId: string): IoniconName {
  return ICON_BY_CATEGORY[categoryId] ?? 'tv';
}

export function getCategoryTint(categoryId: string): { bg: string; icon: string } {
  const key = TINT_BY_CATEGORY[categoryId] ?? TINT_CYCLE[hashString(categoryId) % TINT_CYCLE.length];
  return colors.category[key];
}
