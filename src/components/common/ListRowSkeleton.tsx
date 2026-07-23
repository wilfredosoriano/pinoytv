import { View } from 'react-native';
import { Skeleton } from './Skeleton';

interface ListRowSkeletonProps {
  trailing?: boolean;
}

export function ListRowSkeleton({ trailing = true }: ListRowSkeletonProps) {
  return (
    <View className="flex-row items-center gap-3 px-4 py-3">
      <Skeleton width={48} height={48} radius={12} />
      <View className="flex-1 gap-2">
        <Skeleton width="55%" height={15} radius={4} />
        <Skeleton width="35%" height={12} radius={4} />
      </View>
      {trailing ? <Skeleton width={20} height={20} radius={10} /> : null}
    </View>
  );
}

export function ListRowSkeletonGroup({ count = 8, trailing = true }: { count?: number; trailing?: boolean }) {
  return (
    <View>
      {Array.from({ length: count }).map((_, i) => (
        <ListRowSkeleton key={i} trailing={trailing} />
      ))}
    </View>
  );
}
