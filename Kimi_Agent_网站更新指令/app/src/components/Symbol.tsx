type SymbolType =
  | 'circle'
  | 'half-circle'
  | 'hash'
  | 'triangle'
  | 'x'
  | 'square-diagonal'
  | 'concentric'
  | 'quarter-circle'
  | 'arrow-down';

interface SymbolProps {
  type: SymbolType;
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function Symbol({ type, size = 24, className = '', style }: SymbolProps) {
  const s = size;
  const hw = s / 2; // half width
  const pad = 2; // padding from edges
  const r = hw - pad; // radius for circle-based symbols

  const renderSymbol = () => {
    switch (type) {
      case 'circle':
        return (
          <circle
            cx={hw}
            cy={hw}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        );
      case 'half-circle':
        return (
          <path
            d={`M ${pad} ${hw} A ${r} ${r} 0 0 1 ${s - pad} ${hw}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        );
      case 'hash':
        return (
          <>
            <line
              x1={pad}
              y1={hw - 4}
              x2={s - pad}
              y2={hw + 4}
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={pad}
              y1={hw + 4}
              x2={s - pad}
              y2={hw - 4}
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </>
        );
      case 'triangle':
        return (
          <polygon
            points={`${hw},${pad} ${pad},${s - pad} ${s - pad},${s - pad}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        );
      case 'x':
        return (
          <>
            <line
              x1={pad}
              y1={pad}
              x2={s - pad}
              y2={s - pad}
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={s - pad}
              y1={pad}
              x2={pad}
              y2={s - pad}
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </>
        );
      case 'square-diagonal':
        return (
          <>
            <rect
              x={pad}
              y={pad}
              width={s - pad * 2}
              height={s - pad * 2}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1={pad}
              y1={s - pad}
              x2={s - pad}
              y2={pad}
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </>
        );
      case 'concentric':
        return (
          <>
            <circle
              cx={hw}
              cy={hw}
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            <circle
              cx={hw}
              cy={hw}
              r={r * 0.5}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </>
        );
      case 'quarter-circle':
        return (
          <path
            d={`M ${pad} ${hw} L ${pad} ${pad} L ${hw} ${pad}`}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        );
      case 'arrow-down':
        return (
          <>
            <line
              x1={hw}
              y1={pad}
              x2={hw}
              y2={s - pad - 4}
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points={`${pad + 4},${s - pad - 8} ${hw},${s - pad} ${s - pad - 4},${s - pad - 8}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              vectorEffect="non-scaling-stroke"
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      width={s}
      height={s}
      viewBox={`0 0 ${s} ${s}`}
      className={className}
      style={style}
    >
      {renderSymbol()}
    </svg>
  );
}

export type { SymbolType };
