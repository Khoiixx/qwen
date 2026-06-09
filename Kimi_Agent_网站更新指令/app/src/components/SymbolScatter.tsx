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

interface SymbolScatterProps {
  columns?: number;
  rows?: number;
  symbolSize?: number;
  gap?: number;
  className?: string;
  style?: React.CSSProperties;
  opacity?: number;
  color?: string;
}

export function SymbolScatter({
  columns = 8,
  rows = 4,
  symbolSize = 24,
  gap = 8,
  className = '',
  style,
  opacity = 0.4,
  color = '#002891',
}: SymbolScatterProps) {
  const symbols = useMemo(() => {
    const items: {
      type: SymbolType;
      rotation: number;
      key: string;
    }[] = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < columns; c++) {
        const typeIndex = Math.floor(Math.random() * SYMBOL_TYPES.length);
        const rotation = Math.random() * 40 - 20; // -20 to +20 degrees
        items.push({
          type: SYMBOL_TYPES[typeIndex],
          rotation,
          key: `${r}-${c}`,
        });
      }
    }

    return items;
  }, [columns, rows]);

  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, ${symbolSize}px)`,
        gridTemplateRows: `repeat(${rows}, ${symbolSize}px)`,
        gap: `${gap}px`,
        ...style,
      }}
    >
      {symbols.map((s) => (
        <Symbol
          key={s.key}
          type={s.type}
          size={symbolSize}
          style={{
            transform: `rotate(${s.rotation}deg)`,
            opacity,
            color,
          }}
        />
      ))}
    </div>
  );
}
