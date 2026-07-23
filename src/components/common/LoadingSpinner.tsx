import { ActivityIndicator, Text, View } from 'react-native';
import { colors } from '@/theme/theme';

interface LoadingSpinnerProps {
  label?: string;
}

export function LoadingSpinner({ label }: LoadingSpinnerProps) {
  return (
    <View className="flex-1 bg-bg items-center justify-center gap-3">
      <ActivityIndicator size="large" color={colors.primary} />
      {label ? <Text className="text-textSecondary text-sm">{label}</Text> : null}
    </View>
  );
}
