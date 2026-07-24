import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '@/components/common/Icon';
import { EmptyState } from '@/components/common/EmptyState';
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from '@/hooks/useNotifications';
import { formatRelativeTime } from '@/lib/format';
import { colors } from '@/theme/theme';
import type { AppNotification } from '@/types/notification';

function notificationIcon(type: AppNotification['type']) {
  return type === 'app_update' ? 'download-outline' : 'radio-outline';
}

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const { data: notifications = [], isLoading } = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();
  const hasUnread = notifications.some((n) => !n.isRead);

  function handlePress(notification: AppNotification) {
    if (!notification.isRead) markRead.mutate(notification.id);

    if (notification.type === 'stream_live' && notification.streamId) {
      router.push(`/streamPlayer/${notification.streamId}`);
    } else if (notification.type === 'app_update') {
      router.push('/(tabs)/settings');
    }
  }

  return (
    <View className="flex-1 bg-bg" style={{ paddingTop: insets.top }}>
      <View className="flex-row items-center justify-between px-4 py-3">
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Icon name="close" size={24} color={colors.textPrimary} />
        </Pressable>
        <Text className="text-textPrimary text-screenTitle font-bold">Notifications</Text>
        <Pressable onPress={() => markAllRead.mutate()} hitSlop={8} disabled={!hasUnread}>
          <Text className={`text-subtitle ${hasUnread ? 'text-primary' : 'text-textMuted'}`}>Mark all read</Text>
        </Pressable>
      </View>

      {!isLoading && notifications.length === 0 ? (
        <EmptyState
          icon="notifications-outline"
          title="No notifications yet"
          message="You'll see followed streams going live and app updates here."
        />
      ) : (
        <FlashList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => handlePress(item)}
              className={`flex-row items-start gap-3 px-4 py-3 active:opacity-70 ${item.isRead ? '' : 'bg-surface'}`}
            >
              <View className="w-9 h-9 rounded-full bg-surfaceAlt items-center justify-center">
                <Icon name={notificationIcon(item.type)} size={18} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="text-textPrimary text-body font-medium" numberOfLines={2}>
                  {item.title}
                </Text>
                {item.body ? (
                  <Text className="text-textSecondary text-subtitle" numberOfLines={2}>
                    {item.body}
                  </Text>
                ) : null}
                <Text className="text-textMuted text-caption pt-0.5">{formatRelativeTime(item.createdAt)}</Text>
              </View>
              {!item.isRead ? <View className="w-2 h-2 rounded-full bg-primary mt-2" /> : null}
            </Pressable>
          )}
          contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
        />
      )}
    </View>
  );
}
