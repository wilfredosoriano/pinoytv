import { Modal, Pressable, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { Category } from '@/types/category';

interface CategoryFilterModalProps {
  visible: boolean;
  categories: Category[];
  selectedCategoryId: string | null;
  onSelect: (categoryId: string | null) => void;
  onClose: () => void;
}

export function CategoryFilterModal({
  visible,
  categories,
  selectedCategoryId,
  onSelect,
  onClose,
}: CategoryFilterModalProps) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/60 justify-end" onPress={onClose}>
        <Pressable className="bg-surface rounded-t-lg max-h-[70%]" onPress={(e) => e.stopPropagation()}>
          <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
            <Text className="text-textPrimary text-body font-semibold">Filter by Category</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Icon name="close" size={22} color={colors.textSecondary} />
            </Pressable>
          </View>

          <Pressable
            className="flex-row items-center justify-between px-4 py-3"
            onPress={() => {
              onSelect(null);
              onClose();
            }}
          >
            <Text className="text-textPrimary text-body">All Categories</Text>
            {selectedCategoryId === null ? <Icon name="checkmark" size={20} color={colors.primary} /> : null}
          </Pressable>

          {categories.map((category) => (
            <Pressable
              key={category.id}
              className="flex-row items-center justify-between px-4 py-3"
              onPress={() => {
                onSelect(category.id);
                onClose();
              }}
            >
              <Text className="text-textPrimary text-body">{category.name}</Text>
              {selectedCategoryId === category.id ? (
                <Icon name="checkmark" size={20} color={colors.primary} />
              ) : null}
            </Pressable>
          ))}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
