import { View } from 'react-native';
import { Skeleton } from '@/components/common/Skeleton';

export function CategoryGridSkeleton({ count = 8 }: { count?: number }) {
  const rows: number[] = [];
  for (let i = 0; i < count; i += 2) rows.push(i);

  return (
    <View style={{ padding: 16 }}>
      {rows.map((rowStart) => (
        <View key={rowStart} className="flex-row gap-3 mb-3">
          {[0, 1].map((col) => (
            <View key={col} className="flex-1 rounded-lg p-4 gap-3 bg-surface">
              <Skeleton width={44} height={44} radius={22} />
              <View className="gap-2">
                <Skeleton width="70%" height={15} radius={4} />
                <Skeleton width="30%" height={12} radius={4} />
              </View>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
}
