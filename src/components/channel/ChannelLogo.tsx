import { useState } from 'react';
import { Image, View } from 'react-native';
import { Icon } from '@/components/common/Icon';
import { colors } from '@/theme/theme';

interface ChannelLogoProps {
  logoUrl: string | null;
  size?: number;
  radius?: number;
}

export function ChannelLogo({ logoUrl, size = 48, radius = 12 }: ChannelLogoProps) {
  const [failed, setFailed] = useState(false);

  if (!logoUrl || failed) {
    return (
      <View
        style={{ width: size, height: size, borderRadius: radius }}
        className="bg-surfaceAlt items-center justify-center"
      >
        <Icon name="tv-outline" size={size * 0.5} color={colors.textMuted} />
      </View>
    );
  }

  return (
    <Image
      source={{ uri: logoUrl }}
      style={{ width: size, height: size, borderRadius: radius }}
      className="bg-surfaceAlt"
      resizeMode="contain"
      onError={() => setFailed(true)}
    />
  );
}
