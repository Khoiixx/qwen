import { useRef, useCallback } from 'react';
import { SymbolRing } from '../components/SymbolRing';
import { useCascade } from '../hooks/useCascade';
import { useLenisInstance } from '../hooks/useLenis';

export function ContactFooter() {
  const lenis = useLenisInstance();
  const headingRef = useRef<HTMLHeadingElement>(null);
  useCascade(headingRef, { by: 'words', maxSpread: 250, maxSpreadMobile: 150 });

  const scrollTo = useCallback(
    (target: string) => {
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [lenis]
  );

  return (
    <footer id="contact" className="bg-white py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        {/* Label */}
        <p className="text-label text-muted-text text-center mb-4">
          ENOUGH ABOUT ME
        </p>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="cascade-text font-display font-semibold text-6xl md:text-7xl lg:text-8xl text-deep-blue tracking-tight text-center"
        >
          SAY HI
        </h2>

        {/* Contact options */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16 mt-16">
          <a
            href="https://media1.tenor.com/m/8JSTqLq5ot8AAAAC/cute-blinking.gif"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-lg text-deep-blue link-underline hover:text-muted-text transition-colors duration-200"
          >
            qwenny@tutamail.com
            <span>&rarr;</span>
          </a>
        </div>

        {/* Bottom navigation */}
        <nav className="flex items-center justify-center gap-6 md:gap-8 mt-16">
          <button
            onClick={() => scrollTo('#about')}
            className="text-body-small text-muted-text hover:text-deep-blue transition-colors duration-200"
          >
            About
          </button>
          <span className="text-muted-text">|</span>
          <button
            onClick={() => scrollTo('#interests')}
            className="text-body-small text-muted-text hover:text-deep-blue transition-colors duration-200"
          >
            Interests
          </button>
          <span className="text-muted-text">|</span>
          <button
            onClick={() => scrollTo('#quote')}
            className="text-body-small text-muted-text hover:text-deep-blue transition-colors duration-200"
          >
            Quote
          </button>
        </nav>

        {/* Rotating symbol ring */}
        <div className="flex justify-center mt-16">
          <SymbolRing
            count={20}
            diameter={400}
            symbolSize={24}
            opacity={0.3}
            color="#002891"
            reverse={true}
            centerContent={
              <button
                onClick={() => scrollTo('#hero')}
                className="text-deep-blue/40 hover:text-deep-blue/70 transition-colors"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19,12 12,5 5,12" />
                </svg>
              </button>
            }
          />
        </div>

        {/* Footer bar */}
        <div className="mt-16 pt-6 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-label text-muted-text">QWEN 2025</span>
          <span className="text-label text-muted-text">
            i like cat btw
          </span>
        </div>
      </div>
    </footer>
  );
}
