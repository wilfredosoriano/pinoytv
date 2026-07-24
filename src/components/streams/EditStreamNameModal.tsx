import { useEffect, useState } from 'react';
import { Modal, Pressable, Text, TextInput, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';
import type { CustomStream } from '@/types/customStream';

interface EditStreamNameModalProps {
  stream: CustomStream | null;
  onClose: () => void;
  onSave: (name: string) => void;
}

export function EditStreamNameModal({ stream, onClose, onSave }: EditStreamNameModalProps) {
  const [name, setName] = useState('');

  useEffect(() => {
    if (stream) setName(stream.name);
  }, [stream]);

  function handleSave() {
    if (!name.trim()) return;
    onSave(name.trim());
    onClose();
  }

  return (
    <Modal visible={!!stream} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable className="flex-1 bg-black/60 justify-end" onPress={onClose}>
        <Pressable className="bg-surface rounded-t-lg" onPress={(e) => e.stopPropagation()}>
          <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
            <Text className="text-textPrimary text-body font-semibold">Rename Stream</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <Icon name="close" size={22} color={colors.textSecondary} />
            </Pressable>
          </View>

          <View className="p-4 gap-4">
            <View className="gap-1.5">
              <Text className="text-textSecondary text-subtitle">Name</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholderTextColor={colors.textMuted}
                autoFocus
                className="bg-surfaceAlt rounded-md px-3 h-11 text-textPrimary text-body"
              />
            </View>

            <Pressable
              onPress={handleSave}
              disabled={!name.trim()}
              className={`flex-row items-center justify-center gap-2 rounded-md py-3 ${
                name.trim() ? 'bg-primary' : 'bg-surfaceAlt'
              }`}
            >
              <Text className={`text-body font-semibold ${name.trim() ? 'text-white' : 'text-textMuted'}`}>
                Save
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
