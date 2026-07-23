import { View } from 'react-native';
import { Skeleton } from '@/components/common/Skeleton';

export function ChannelDetailsSkeleton() {
  return (
    <View>
      <View className="items-center gap-3 px-4 mb-6">
        <Skeleton width={96} height={96} radius={20} />
        <View className="items-center gap-2">
          <Skeleton width={140} height={20} radius={4} />
          <Skeleton width={100} height={13} radius={4} />
        </View>
      </View>

      <View className="flex-row gap-3 px-4 mb-6">
        <View className="flex-1">
          <Skeleton height={44} radius={8} />
        </View>
        <View className="flex-1">
          <Skeleton height={44} radius={8} />
        </View>
      </View>

      <View className="px-4 mb-6 gap-2">
        <Skeleton width={100} height={16} radius={4} />
        <Skeleton width="100%" height={13} radius={4} />
        <Skeleton width="90%" height={13} radius={4} />
        <Skeleton width="60%" height={13} radius={4} />
      </View>

      <View className="px-4 gap-2">
        <Skeleton width={80} height={16} radius={4} />
        <Skeleton width={90} height={28} radius={14} />
      </View>
    </View>
  );
}
