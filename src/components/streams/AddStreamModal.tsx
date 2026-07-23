import { useState } from 'react';
import { Modal, Pressable, Text, TextInput, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { StreamPlatform } from '@/types/customStream';

interface AddStreamModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (input: { name: string; platform: StreamPlatform; identifier: string }) => void;
}

export function AddStreamModal({ visible, onClose, onSubmit }: AddStreamModalProps) {
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState<StreamPlatform>('youtube');
  const [identifier, setIdentifier] = useState('');

  function reset() {
    setName('');
    setPlatform('youtube');
    setIdentifier('');
  }

  function handleClose() {
    reset();
    onClose();
  }

  function handleSubmit() {
    if (!name.trim() || !identifier.trim()) return;
    onSubmit({ name: name.trim(), platform, identifier: identifier.trim() });
    reset();
    onClose();
  }

  const canSubmit = name.trim().length > 0 && identifier.trim().length > 0;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <Pressable className="flex-1 bg-black/60 justify-end" onPress={handleClose}>
        <Pressable className="bg-surface rounded-t-lg" onPress={(e) => e.stopPropagation()}>
          <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
            <Text className="text-textPrimary text-body font-semibold">Add Stream</Text>
            <Pressable onPress={handleClose} hitSlop={8}>
              <Icon name="close" size={22} color={colors.textSecondary} />
            </Pressable>
          </View>

          <View className="p-4 gap-4">
            <View className="flex-row gap-3">
              <Pressable
                onPress={() => setPlatform('youtube')}
                className={`flex-1 flex-row items-center justify-center gap-2 rounded-md py-3 ${
                  platform === 'youtube' ? 'bg-primary' : 'bg-surfaceAlt'
                }`}
              >
                <Icon name="logo-youtube" size={18} color={colors.textPrimary} />
                <Text className="text-textPrimary text-body font-medium">YouTube</Text>
              </Pressable>
              <Pressable
                onPress={() => setPlatform('facebook')}
                className={`flex-1 flex-row items-center justify-center gap-2 rounded-md py-3 ${
                  platform === 'facebook' ? 'bg-primary' : 'bg-surfaceAlt'
                }`}
              >
                <Icon name="logo-facebook" size={18} color={colors.textPrimary} />
                <Text className="text-textPrimary text-body font-medium">Facebook</Text>
              </Pressable>
            </View>

            <View className="gap-1.5">
              <Text className="text-textSecondary text-subtitle">Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g. GMA News YouTube"
                placeholderTextColor={colors.textMuted}
                className="bg-surfaceAlt rounded-md px-3 h-11 text-textPrimary text-body"
              />
            </View>

            <View className="gap-1.5">
              <Text className="text-textSecondary text-subtitle">
                {platform === 'youtube' ? 'YouTube Channel ID or Video Link' : 'Facebook Video or Page URL'}
              </Text>
              <TextInput
                value={identifier}
                onChangeText={setIdentifier}
                placeholder={platform === 'youtube' ? 'UCxxxxxxxxxxxxxxxxxxxxxx' : 'https://facebook.com/...'}
                placeholderTextColor={colors.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                className="bg-surfaceAlt rounded-md px-3 h-11 text-textPrimary text-body"
              />
              <Text className="text-textMuted text-caption">
                {platform === 'youtube'
                  ? "Paste the channel ID (UC...) to auto-show whatever it's live-streaming - shows \"offline\" when it isn't. Or paste a specific video link instead."
                  : 'Paste the live video link once the page goes live, or the Page URL to show its videos.'}
              </Text>
            </View>

            <Pressable
              onPress={handleSubmit}
              disabled={!canSubmit}
              className={`items-center rounded-md py-3 ${canSubmit ? 'bg-primary' : 'bg-surfaceAlt'}`}
            >
              <Text className={`text-body font-semibold ${canSubmit ? 'text-white' : 'text-textMuted'}`}>
                Add Stream
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
