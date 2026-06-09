import { useRef } from 'react';
import { Symbol } from '../components/Symbol';
import { useCascade } from '../hooks/useCascade';

export function QuoteSection() {
  const quoteRef = useRef<HTMLHeadingElement>(null);
  useCascade(quoteRef, { by: 'words', maxSpread: 200, maxSpreadMobile: 100 });

  return (
    <section
      id="quote"
      className="relative bg-deep-blue py-32 md:py-48 overflow-hidden"
    >
      {/* Corner decorations */}
      <div className="absolute top-8 left-8 flex gap-2">
        <Symbol type="circle" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="x" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="triangle" size={20} style={{ opacity: 0.2, color: '#fff' }} />
      </div>
      <div className="absolute top-8 right-8 flex gap-2">
        <Symbol type="hash" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="concentric" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="half-circle" size={20} style={{ opacity: 0.2, color: '#fff' }} />
      </div>
      <div className="absolute bottom-8 left-8 flex gap-2">
        <Symbol type="square-diagonal" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="quarter-circle" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="arrow-down" size={20} style={{ opacity: 0.2, color: '#fff' }} />
      </div>
      <div className="absolute bottom-8 right-8 flex gap-2">
        <Symbol type="triangle" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="circle" size={20} style={{ opacity: 0.2, color: '#fff' }} />
        <Symbol type="hash" size={20} style={{ opacity: 0.2, color: '#fff' }} />
      </div>

      {/* Quote content */}
      <div className="relative z-10 max-w-[900px] mx-auto px-6 md:px-8 text-center">
        <h2
          ref={quoteRef}
          className="cascade-text font-display font-semibold text-5xl md:text-6xl lg:text-8xl text-white tracking-tight"
        >
          Just be yourself
          <span className="text-[1.2em]">.</span>
        </h2>
        <p className="text-body-small text-white/60 mt-8">
          i meannn if you want to
        </p>
      </div>
    </section>
  );
}
