import { useMemo } from 'react';
import { Symbol, type SymbolType } from './Symbol';

const SYMBOL_TYPES: SymbolType[] = [
  'circle',
  'half-circle',
  'hash',
  'triangle',
  'x',
  'square-diagonal',
  'concentric',
  'quarter-circle',
  'arrow-down',
];

interface SymbolRingProps {
  count?: number;
  diameter?: number;
  symbolSize?: number;
  className?: string;
  style?: React.CSSProperties;
  opacity?: number;
  color?: string;
  reverse?: boolean;
  centerContent?: React.ReactNode;
}

export function SymbolRing({
  count = 20,
  diameter = 400,
  symbolSize = 24,
  className = '',
  style,
  opacity = 0.3,
  color = '#002891',
  reverse = false,
  centerContent,
}: SymbolRingProps) {
  const radius = diameter / 2;
  const symbols = useMemo(() => {
    const items: {
      type: SymbolType;
      angle: number;
      x: number;
      y: number;
      rotation: number;
    }[] = [];

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 360;
      const rad = (angle * Math.PI) / 180;
      const x = Math.cos(rad) * radius + radius;
      const y = Math.sin(rad) * radius + radius;
      const rotation = angle + 90; // face outward
      const typeIndex = i % SYMBOL_TYPES.length;

      items.push({
        type: SYMBOL_TYPES[typeIndex],
        angle,
        x,
        y,
        rotation,
      });
    }

    return items;
  }, [count, radius]);

  return (
    <div
      className={`ring-hover-container relative ${className}`}
      style={{
        width: diameter,
        height: diameter,
        ...style,
      }}
    >
      {/* Rotating container */}
      <div
        className={`absolute inset-0 ${reverse ? 'animate-rotate-slow-reverse' : 'animate-rotate-slow'}`}
        style={{
          transition: 'animation-duration 0.5s',
        }}
      >
        {symbols.map((s, i) => (
          <Symbol
            key={i}
            type={s.type}
            size={symbolSize}
            style={{
              position: 'absolute',
              left: s.x - symbolSize / 2,
              top: s.y - symbolSize / 2,
              transform: `rotate(${s.rotation}deg)`,
              opacity,
              color,
            }}
          />
        ))}
      </div>

      {/* Center content */}
      {centerContent && (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ zIndex: 1 }}
        >
          {centerContent}
        </div>
      )}
    </div>
  );
}
