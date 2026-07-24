import { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AddStreamModal } from '@/components/streams/AddStreamModal';
import { EditStreamNameModal } from '@/components/streams/EditStreamNameModal';
import { StreamListItem } from '@/components/streams/StreamListItem';
import { Icon } from '@/components/common/Icon';
import { EmptyState } from '@/components/common/EmptyState';
import {
  useAddCustomStream,
  useCustomStreams,
  useRemoveCustomStream,
  useRenameCustomStream,
} from '@/hooks/useCustomStreams';
import { colors } from '@/theme/theme';
import type { CustomStream } from '@/types/customStream';

type ListRow = { type: 'header'; label: string } | { type: 'stream'; stream: CustomStream };

export default function StreamsScreen() {
  const insets = useSafeAreaInsets();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingStream, setEditingStream] = useState<CustomStream | null>(null);
  const { data: streams = [], isLoading } = useCustomStreams();
  const addStream = useAddCustomStream();
  const removeStream = useRemoveCustomStream();
  const renameStream = useRenameCustomStream();

  const existingCategories = useMemo(
    () => Array.from(new Set(streams.map((s) => s.category))).sort((a, b) => a.localeCompare(b)),
    [streams]
  );

  const rows = useMemo<ListRow[]>(() => {
    const result: ListRow[] = [];
    for (const category of existingCategories) {
      result.push({ type: 'header', label: category });
      for (const stream of streams.filter((s) => s.category === category)) {
        result.push({ type: 'stream', stream });
      }
    }
    return result;
  }, [streams, existingCategories]);

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <Text className="text-textPrimary text-screenTitle font-bold">Streams</Text>
        <Pressable onPress={() => setModalVisible(true)} hitSlop={8}>
          <Icon name="add-circle" size={26} color={colors.primary} />
        </Pressable>
      </View>

      {!isLoading && streams.length === 0 ? (
        <EmptyState
          icon="logo-youtube"
          title="No streams added yet"
          message="Add a YouTube channel to watch it here."
        />
      ) : (
        <FlashList
          data={rows}
          keyExtractor={(row, index) => (row.type === 'header' ? `h-${row.label}` : row.stream.id) + index}
          getItemType={(row) => row.type}
          renderItem={({ item }) =>
            item.type === 'header' ? (
              <View className="bg-bgAlt px-4 py-1.5">
                <Text className="text-textMuted text-caption font-semibold">{item.label}</Text>
              </View>
            ) : (
              <StreamListItem
                stream={item.stream}
                onPress={() => router.push(`/streamPlayer/${item.stream.id}`)}
                onEdit={() => setEditingStream(item.stream)}
                onRemove={() => removeStream.mutate(item.stream.id)}
              />
            )
          }
          contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
          style={{ flex: 1 }}
        />
      )}

      <AddStreamModal
        visible={modalVisible}
        existingCategories={existingCategories}
        onClose={() => setModalVisible(false)}
        onSubmit={(input) => addStream.mutate(input)}
      />

      <EditStreamNameModal
        stream={editingStream}
        onClose={() => setEditingStream(null)}
        onSave={(name) => editingStream && renameStream.mutate({ id: editingStream.id, name })}
      />
    </View>
  );
}
