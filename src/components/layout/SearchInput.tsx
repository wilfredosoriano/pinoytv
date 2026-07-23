import { forwardRef } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

interface SearchInputProps extends Omit<TextInputProps, 'style'> {
  placeholder?: string;
}

export const SearchInput = forwardRef<TextInput, SearchInputProps>(function SearchInput(
  { placeholder = 'Search channels...', ...props },
  ref
) {
  return (
    <View className="flex-row items-center bg-surface rounded-md px-3 h-11 mx-4 mb-4 gap-2">
      <Icon name="search" size={18} color={colors.textMuted} />
      <TextInput
        ref={ref}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        className="flex-1 text-textPrimary text-body"
        {...props}
      />
    </View>
  );
});
