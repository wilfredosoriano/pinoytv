import { Pressable, Switch, Text, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

interface SettingsRowProps {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  value?: string;
  onPress?: () => void;
  toggleValue?: boolean;
  onToggle?: (value: boolean) => void;
}

export function SettingsRow({ icon, label, value, onPress, toggleValue, onToggle }: SettingsRowProps) {
  const isToggle = toggleValue !== undefined;

  const content = (
    <View className="flex-row items-center gap-3 px-4 py-3">
      <Icon name={icon} size={20} color={colors.textSecondary} />
      <Text className="flex-1 text-textPrimary text-body">{label}</Text>
      {isToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFFFFF"
        />
      ) : (
        <>
          {value ? <Text className="text-textSecondary text-subtitle">{value}</Text> : null}
          {onPress ? <Icon name="chevron-forward" size={18} color={colors.textMuted} /> : null}
        </>
      )}
    </View>
  );

  if (isToggle || !onPress) return content;

  return (
    <Pressable onPress={onPress} className="active:opacity-70">
      {content}
    </Pressable>
  );
}
