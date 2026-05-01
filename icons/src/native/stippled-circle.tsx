import { nativeThemes } from '@bunny-ui/design-tokens';
/**
 * Stippled circle — dandelion puffball pattern.
 * Concentric rings of dots with slight random offset.
 * Dense center, gradually sparser toward edges.
 */
import { useMemo } from 'react';
import { Circle, Svg } from 'react-native-svg';

interface StippledCircleProps {
  size?: number;
  color?: string;
}

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return s / 2147483647 - 0.5; // range -0.5 to 0.5
  };
}

function generateDots(size: number) {
  const cx = size / 2;
  const cy = size / 2;
  const maxR = size * 0.44;
  const dots: { x: number; y: number; r: number; o: number }[] = [];
  const rand = seededRandom(77);

  // Ring definitions: [radius fraction, dot count, dot size, opacity, jitter]
  // More uniform density — inner not too dense, outer not too sparse
  const rings: [number, number, number, number, number][] = [
    [0.0, 1, 0.032, 0.9, 0], // center
    [0.12, 6, 0.026, 0.85, 0.03], // ring 1
    [0.24, 8, 0.024, 0.8, 0.04], // ring 2
    [0.36, 11, 0.023, 0.75, 0.04], // ring 3
    [0.48, 13, 0.022, 0.7, 0.05], // ring 4
    [0.58, 15, 0.021, 0.65, 0.05], // ring 5
    [0.68, 18, 0.02, 0.58, 0.05], // ring 6
    [0.78, 18, 0.019, 0.5, 0.06], // ring 7
    [0.87, 17, 0.018, 0.42, 0.06], // ring 8
    [0.95, 15, 0.016, 0.35, 0.06], // ring 9 — outermost
  ];

  for (const [radiusFrac, count, dotSize, opacity, jitter] of rings) {
    if (count === 1) {
      // Center dot
      dots.push({ x: cx, y: cy, r: size * dotSize, o: opacity });
      continue;
    }
    const ringR = maxR * radiusFrac;
    const angleStep = (Math.PI * 2) / count;
    const startAngle = rand() * Math.PI; // slight rotation offset per ring
    for (let i = 0; i < count; i++) {
      const angle = startAngle + i * angleStep;
      const jx = rand() * jitter * size;
      const jy = rand() * jitter * size;
      dots.push({
        x: cx + ringR * Math.cos(angle) + jx,
        y: cy + ringR * Math.sin(angle) + jy,
        r: size * dotSize * (0.85 + Math.abs(rand()) * 0.3), // slight size variation
        o: opacity,
      });
    }
  }

  return dots;
}

export function StippledCircle({
  size = 28,
  color = nativeThemes.default.light.colors.success,
}: StippledCircleProps) {
  const dots = useMemo(() => generateDots(size), [size]);

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {dots.map((dot, i) => (
        <Circle key={i} cx={dot.x} cy={dot.y} r={dot.r} fill={color} opacity={dot.o} />
      ))}
    </Svg>
  );
}
