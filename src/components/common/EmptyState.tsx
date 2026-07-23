import { Text, View } from 'react-native';
import { Icon } from './Icon';
import { colors } from '@/theme/theme';
import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
  icon?: ComponentProps<typeof Ionicons>['name'];
  title: string;
  message?: string;
}

export function EmptyState({ icon = 'tv-outline', title, message }: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center gap-3 px-8 py-16">
      <Icon name={icon} size={40} color={colors.textMuted} />
      <Text className="text-textPrimary text-base font-semibold text-center">{title}</Text>
      {message ? <Text className="text-textSecondary text-sm text-center">{message}</Text> : null}
    </View>
  );
}
