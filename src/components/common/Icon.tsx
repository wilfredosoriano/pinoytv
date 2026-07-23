import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

type IoniconName = ComponentProps<typeof Ionicons>['name'];

interface IconProps {
  name: IoniconName;
  size?: number;
  color?: string;
}

export function Icon({ name, size = 20, color = '#FFFFFF' }: IconProps) {
  return <Ionicons name={name} size={size} color={color} />;
}
