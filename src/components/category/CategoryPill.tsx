import { Pressable, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { getCategoryIcon, getCategoryTint } from '@/theme/categoryVisuals';

interface CategoryPillProps {
  id: string;
  name: string;
  onPress: () => void;
}

export function CategoryPill({ id, name, onPress }: CategoryPillProps) {
  const tint = getCategoryTint(id);
  const icon = getCategoryIcon(id);

  return (
    <Pressable onPress={onPress} className="items-center gap-1.5 active:opacity-80" style={{ width: 68 }}>
      <View
        className="w-14 h-14 rounded-full items-center justify-center"
        style={{ backgroundColor: tint.bg }}
      >
        <Icon name={icon} size={22} color={tint.icon} />
      </View>
      <Text className="text-textSecondary text-caption text-center" numberOfLines={1}>
        {name}
      </Text>
    </Pressable>
  );
}
