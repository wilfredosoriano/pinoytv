import { Text, View } from 'react-native';

interface SettingsSectionProps {
  title: string;
  children: React.ReactNode;
}

export function SettingsSection({ title, children }: SettingsSectionProps) {
  return (
    <View className="mb-6">
      <Text className="text-textMuted text-caption font-semibold uppercase px-4 mb-2">{title}</Text>
      <View className="bg-surface mx-4 rounded-md overflow-hidden">{children}</View>
    </View>
  );
}
