import Svg, { Circle, Line, Path, Polygon, Rect } from 'react-native-svg';

interface PinoyTvLogoProps {
  size?: number;
}

/** TV-shaped icon with a simplified Philippine flag on the screen, plus two antenna prongs. */
export function PinoyTvLogo({ size = 96 }: PinoyTvLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 96 96">
      {/* Antennas */}
      <Line x1={30} y1={14} x2={16} y2={2} stroke="#D1D5DB" strokeWidth={3} strokeLinecap="round" />
      <Line x1={66} y1={14} x2={80} y2={2} stroke="#D1D5DB" strokeWidth={3} strokeLinecap="round" />

      {/* TV body */}
      <Rect x={6} y={16} width={84} height={66} rx={16} fill="#1A1B23" stroke="#D1D5DB" strokeWidth={3} />

      {/* Screen (clipped flag) */}
      <Rect x={16} y={26} width={64} height={46} rx={6} fill="#FFFFFF" />
      <Rect x={16} y={26} width={64} height={23} fill="#0038A8" />
      <Rect x={16} y={49} width={64} height={23} fill="#CE1126" />
      <Polygon points="16,26 16,72 44,49" fill="#FFFFFF" />
      <Circle cx={28} cy={49} r={7} fill="#FCD116" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <Line
          key={deg}
          x1={28}
          y1={49}
          x2={28 + 11 * Math.cos((deg * Math.PI) / 180)}
          y2={49 + 11 * Math.sin((deg * Math.PI) / 180)}
          stroke="#FCD116"
          strokeWidth={1.5}
        />
      ))}
      <Path d="M20 30 l1.5 3 l3 0 l-2.4 2 l0.9 3 l-2.4 -1.8 l-2.4 1.8 l0.9 -3 l-2.4 -2 l3 0 z" fill="#FCD116" />
      <Path d="M20 68 l1.5 3 l3 0 l-2.4 2 l0.9 3 l-2.4 -1.8 l-2.4 1.8 l0.9 -3 l-2.4 -2 l3 0 z" fill="#FCD116" />
      <Path d="M40 49 l1.5 3 l3 0 l-2.4 2 l0.9 3 l-2.4 -1.8 l-2.4 1.8 l0.9 -3 l-2.4 -2 l3 0 z" fill="#FCD116" />

      {/* Stand */}
      <Rect x={40} y={82} width={16} height={6} rx={2} fill="#D1D5DB" />
    </Svg>
  );
}
