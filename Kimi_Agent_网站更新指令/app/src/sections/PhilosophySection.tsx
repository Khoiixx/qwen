import { useRef } from 'react';
import { SymbolRing } from '../components/SymbolRing';
import { useCascade } from '../hooks/useCascade';
import { useSectionEntrance } from '../hooks/useSectionEntrance';

export function PhilosophySection() {
  const statementRef = useRef<HTMLHeadingElement>(null);
  useCascade(statementRef, { by: 'words', maxSpread: 250, maxSpreadMobile: 150 });

  const textRef = useSectionEntrance('.phil-entrance', 0.12);

  return (
    <section id="philosophy" className="relative bg-white py-32 md:py-48 overflow-hidden">
      {/* Rotating symbol circle - background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <SymbolRing
          count={24}
          diameter={Math.min(600, typeof window !== 'undefined' ? window.innerHeight * 0.6 : 500)}
          symbolSize={24}
          opacity={0.15}
          color="#002891"
          reverse={false}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[800px] mx-auto px-6 md:px-8 text-center">
        <p className="phil-entrance text-label text-muted-text mb-8">
          A QUICK NOTE
        </p>

        <h2
          ref={statementRef}
          className="cascade-text font-display font-semibold text-5xl md:text-6xl lg:text-8xl text-deep-blue tracking-tight"
        >
          I AM NOT AUTISTIC
        </h2>

        <div ref={textRef}>
          <p className="phil-entrance text-lg text-black leading-relaxed mt-12">
            some people have asked i guess??? I just really like routines and
            scripting and K-pop and sleeping with noise in my ears. Totally
            normal. Not a thing. Moving on.
          </p>
          <p className="phil-entrance text-body-small text-muted-text mt-6">
            (This is a joke. Please laugh.)
          </p>
        </div>
      </div>
    </section>
  );
}
