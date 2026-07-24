import { useState } from 'react';
import { ActivityIndicator, Modal, Pressable, Text, TextInput, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { resolveYoutubeChannelInput } from '@/services/youtubeApiClient';
import { colors } from '@/theme/theme';
import type { StreamPlatform } from '@/types/customStream';

interface AddStreamModalProps {
  visible: boolean;
  existingCategories: string[];
  onClose: () => void;
  onSubmit: (input: { name: string; platform: StreamPlatform; identifier: string; category: string }) => void;
}

export function AddStreamModal({ visible, existingCategories, onClose, onSubmit }: AddStreamModalProps) {
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [category, setCategory] = useState('');
  const [resolving, setResolving] = useState(false);
  const [resolveError, setResolveError] = useState<string | null>(null);

  function reset() {
    setName('');
    setIdentifier('');
    setCategory('');
    setResolveError(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function handleSubmit() {
    if (!name.trim() || !identifier.trim() || !category.trim() || resolving) return;
    setResolveError(null);

    let finalIdentifier = identifier.trim();

    setResolving(true);
    let resolution;
    try {
      resolution = await resolveYoutubeChannelInput(identifier);
    } catch (err) {
      setResolving(false);
      setResolveError(err instanceof Error ? err.message : 'Something went wrong resolving that link.');
      return;
    }
    setResolving(false);
    if (resolution.kind === 'unresolved') {
      setResolveError("Couldn't find that channel - double check the link and try again.");
      return;
    }
    if (resolution.kind === 'channel') {
      finalIdentifier = resolution.channelId;
    }
    // 'not-a-channel' means it's a video link - keep the pasted value as-is.

    onSubmit({ name: name.trim(), platform: 'youtube', identifier: finalIdentifier, category: category.trim() });
    reset();
    onClose();
  }

  const canSubmit = name.trim().length > 0 && identifier.trim().length > 0 && category.trim().length > 0 && !resolving;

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
            <View className="flex-row items-center gap-2">
              <Icon name="logo-youtube" size={18} color="#FF0000" />
              <Text className="text-textPrimary text-body font-medium">YouTube</Text>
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
              <Text className="text-textSecondary text-subtitle">YouTube Channel Link</Text>
              <TextInput
                value={identifier}
                onChangeText={(text) => {
                  setIdentifier(text);
                  setResolveError(null);
                }}
                placeholder="https://youtube.com/@GMANetwork"
                placeholderTextColor={colors.textMuted}
                autoCapitalize="none"
                autoCorrect={false}
                className="bg-surfaceAlt rounded-md px-3 h-11 text-textPrimary text-body"
              />
              <Text className="text-textMuted text-caption">
                Paste the channel's link (however you copied it) to auto-show it whenever it's live. Or paste a
                specific video link instead.
              </Text>
              {resolveError ? <Text className="text-live text-caption">{resolveError}</Text> : null}
            </View>

            <View className="gap-1.5">
              <Text className="text-textSecondary text-subtitle">Category</Text>
              <TextInput
                value={category}
                onChangeText={setCategory}
                placeholder="e.g. News, Gaming, Sports"
                placeholderTextColor={colors.textMuted}
                className="bg-surfaceAlt rounded-md px-3 h-11 text-textPrimary text-body"
              />
              {existingCategories.length > 0 ? (
                <View className="flex-row flex-wrap gap-2 pt-1">
                  {existingCategories.map((c) => (
                    <Pressable
                      key={c}
                      onPress={() => setCategory(c)}
                      className={`rounded-full px-3 py-1.5 ${category === c ? 'bg-primary' : 'bg-surfaceAlt'}`}
                    >
                      <Text className={`text-caption ${category === c ? 'text-white' : 'text-textSecondary'}`}>
                        {c}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              ) : null}
            </View>

            <Pressable
              onPress={handleSubmit}
              disabled={!canSubmit}
              className={`flex-row items-center justify-center gap-2 rounded-md py-3 ${canSubmit ? 'bg-primary' : 'bg-surfaceAlt'}`}
            >
              {resolving ? <ActivityIndicator size="small" color={colors.textMuted} /> : null}
              <Text className={`text-body font-semibold ${canSubmit ? 'text-white' : 'text-textMuted'}`}>
                {resolving ? 'Finding channel...' : 'Add Stream'}
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
