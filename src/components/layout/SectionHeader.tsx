import { Pressable, Text, View } from 'react-native';

interface SectionHeaderProps {
  title: string;
  onViewAll?: () => void;
  viewAllLabel?: string;
}

export function SectionHeader({ title, onViewAll, viewAllLabel = 'View all' }: SectionHeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-4 mb-3">
      <Text className="text-textPrimary text-sectionHeader font-semibold">{title}</Text>
      {onViewAll ? (
        <Pressable onPress={onViewAll} hitSlop={8}>
          <Text className="text-textSecondary text-viewAll">{viewAllLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
