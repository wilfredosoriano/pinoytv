import { View } from 'react-native';
import { Skeleton } from '@/components/common/Skeleton';

function CategoryPillSkeleton() {
  return (
    <View className="items-center gap-1.5" style={{ width: 68 }}>
      <Skeleton width={56} height={56} radius={28} />
      <Skeleton width={40} height={11} radius={4} />
    </View>
  );
}

function ChannelCardSkeleton() {
  return (
    <View className="items-center gap-2" style={{ width: 76 }}>
      <Skeleton width={64} height={64} radius={14} />
      <Skeleton width={56} height={11} radius={4} />
    </View>
  );
}

export function HomeSkeleton() {
  return (
    <View>
      <View className="px-4 mb-2">
        <Skeleton height={176} radius={12} />
        <View className="flex-row justify-center gap-1.5 mt-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} width={i === 0 ? 16 : 6} height={6} radius={3} />
          ))}
        </View>
      </View>

      <View className="px-4 mb-3 mt-3">
        <Skeleton width={90} height={16} radius={4} />
      </View>
      <View className="flex-row gap-4 px-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <CategoryPillSkeleton key={i} />
        ))}
      </View>

      <View className="px-4 mb-3 mt-6">
        <Skeleton width={140} height={16} radius={4} />
      </View>
      <View className="flex-row gap-4 px-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <ChannelCardSkeleton key={i} />
        ))}
      </View>
    </View>
  );
}
