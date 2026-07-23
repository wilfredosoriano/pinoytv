import Svg, { Circle, Path, Rect } from 'react-native-svg';

interface SkylineSilhouetteProps {
  width: number;
  height?: number;
}

const BUILDINGS = [
  { x: 0, w: 30, h: 60 },
  { x: 32, w: 22, h: 90 },
  { x: 56, w: 26, h: 50 },
  { x: 84, w: 18, h: 110 },
  { x: 104, w: 30, h: 70 },
  { x: 136, w: 24, h: 95 },
  { x: 162, w: 20, h: 55 },
];

function palm(cx: number, baseY: number, scale: number) {
  return (
    <Path
      key={cx}
      d={`M${cx} ${baseY}
          C${cx - 2 * scale} ${baseY - 20 * scale} ${cx - 1 * scale} ${baseY - 40 * scale} ${cx} ${baseY - 46 * scale}
          M${cx} ${baseY - 46 * scale}
          C${cx - 14 * scale} ${baseY - 52 * scale} ${cx - 22 * scale} ${baseY - 44 * scale} ${cx - 26 * scale} ${baseY - 50 * scale}
          M${cx} ${baseY - 46 * scale}
          C${cx + 14 * scale} ${baseY - 52 * scale} ${cx + 22 * scale} ${baseY - 44 * scale} ${cx + 26 * scale} ${baseY - 50 * scale}
          M${cx} ${baseY - 46 * scale}
          C${cx - 10 * scale} ${baseY - 58 * scale} ${cx - 16 * scale} ${baseY - 66 * scale} ${cx - 18 * scale} ${baseY - 74 * scale}
          M${cx} ${baseY - 46 * scale}
          C${cx + 10 * scale} ${baseY - 58 * scale} ${cx + 16 * scale} ${baseY - 66 * scale} ${cx + 18 * scale} ${baseY - 74 * scale}
          M${cx} ${baseY - 46 * scale} L${cx} ${baseY - 78 * scale}`}
      stroke="#161824"
      strokeWidth={3 * scale}
      strokeLinecap="round"
      fill="none"
    />
  );
}

export function SkylineSilhouette({ width, height = 140 }: SkylineSilhouetteProps) {
  return (
    <Svg width={width} height={height} viewBox="0 0 200 140" preserveAspectRatio="none">
      <Rect x={0} y={0} width={200} height={140} fill="transparent" />
      {BUILDINGS.map((b) => (
        <Rect key={b.x} x={b.x} y={140 - b.h} width={b.w} height={b.h} fill="#12131C" />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <Circle key={i} cx={10 + i * 36} cy={140 - BUILDINGS[i % BUILDINGS.length].h + 10} r={1.5} fill="#F59E0B" opacity={0.5} />
      ))}
      {palm(24, 140, 1)}
      {palm(176, 140, 1.1)}
    </Svg>
  );
}
