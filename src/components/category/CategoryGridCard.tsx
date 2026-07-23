import { Pressable, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { getCategoryIcon, getCategoryTint } from '@/theme/categoryVisuals';

interface CategoryGridCardProps {
  id: string;
  name: string;
  count: number;
  onPress: () => void;
}

export function CategoryGridCard({ id, name, count, onPress }: CategoryGridCardProps) {
  const tint = getCategoryTint(id);
  const icon = getCategoryIcon(id);

  return (
    <Pressable
      onPress={onPress}
      className="flex-1 rounded-lg p-4 gap-3 active:opacity-80"
      style={{ backgroundColor: tint.bg }}
    >
      <View
        className="w-11 h-11 rounded-full items-center justify-center"
        style={{ backgroundColor: `${tint.icon}33` }}
      >
        <Icon name={icon} size={22} color={tint.icon} />
      </View>
      <View>
        <Text className="text-textPrimary text-body font-semibold" numberOfLines={1}>
          {name}
        </Text>
        <Text className="text-textSecondary text-subtitle">{count}</Text>
      </View>
    </Pressable>
  );
}
