import { useRef } from 'react';
import { SymbolScatter } from '../components/SymbolScatter';
import { useCascade } from '../hooks/useCascade';

export function HeroSection() {
  const cascadeRef = useRef<HTMLDivElement>(null);
  useCascade(cascadeRef, { by: 'chars', maxSpread: 250, maxSpreadMobile: 150 });

  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] bg-white overflow-hidden flex items-center"
    >
      {/* Vertical letter column - desktop only */}
      <div
        ref={cascadeRef}
        className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 font-display font-medium text-6xl text-deep-blue leading-tight cascade-text"
        style={{ writingMode: 'vertical-lr', textOrientation: 'upright' }}
      >
        SCRIPTING
      </div>

      {/* Main hero content */}
      <div className="relative w-full px-6 md:px-8 lg:px-12">
        <h1
          className="font-display font-semibold text-deep-blue leading-none"
          style={{
            fontSize: 'clamp(80px, 22vw, 400px)',
            letterSpacing: '-0.02em',
          }}
        >
          QWEN
        </h1>
        <p className="text-body-small text-muted-text mt-6 max-w-md">
          Personal website of a 19-year-old human being
        </p>
      </div>

      {/* Vertical label - right edge, desktop only */}
      <div className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
        <span
          className="text-label text-deep-blue tracking-widest"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
          }}
        >
          SCRIPTING
        </span>
        <span
          className="text-label text-deep-blue tracking-widest"
          style={{
            writingMode: 'vertical-rl',
            transform: 'rotate(180deg)',
          }}
        >
          BASED IN MY BEDROOM
        </span>
      </div>

      {/* Symbol cluster - bottom right */}
      <div className="absolute bottom-16 right-8 md:right-24 hidden sm:block">
        <SymbolScatter
          columns={8}
          rows={4}
          symbolSize={20}
          gap={6}
          opacity={0.4}
          color="#002891"
        />
      </div>
    </section>
  );
}
