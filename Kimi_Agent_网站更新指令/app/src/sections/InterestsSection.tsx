import { useRef } from 'react';
import { InterestCard } from '../components/InterestCard';
import { Symbol, SymbolScatter } from '../components';
import { useCascade } from '../hooks/useCascade';
import { useSectionEntrance } from '../hooks/useSectionEntrance';

export function InterestsSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useCascade(headingRef, { by: 'words', maxSpread: 250, maxSpreadMobile: 150 });

  const cardsRef = useSectionEntrance('.interest-card', 0.15);

  return (
    <section id="interests" className="bg-light-gray py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <p className="text-label text-muted-text text-center mb-4">
          THE THREE PILLARS OF MY LIFE
        </p>
        <h2
          ref={headingRef}
          className="cascade-text font-display font-semibold text-6xl md:text-7xl lg:text-8xl text-deep-blue tracking-tight text-center mb-16"
        >
          WHAT I DO
        </h2>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Card 1: Scripting */}
          <InterestCard
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <polyline points="16,12 8,24 16,36" />
                <polyline points="32,12 40,24 32,36" />
              </svg>
            }
            title="SCRIPTING"
            body="im not a pro script writer so sometime it works and sometime it dont"
            tag="AUTOMATION"
            decoration={
              <SymbolScatter
                columns={3}
                rows={2}
                symbolSize={18}
                gap={4}
                opacity={0.2}
                color="#002891"
              />
            }
          />

          {/* Card 2: K-pop */}
          <InterestCard
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <ellipse cx="18" cy="24" rx="6" ry="8" />
                <line x1="24" y1="24" x2="30" y2="18" />
                <ellipse cx="32" cy="16" rx="4" ry="5" />
                <line x1="24" y1="24" x2="30" y2="30" />
              </svg>
            }
            title="K-POP"
            body="go stream Lemonade by Aespa"
            tag="MUSIC"
            decoration={
              <div className="flex gap-2">
                <Symbol type="circle" size={18} style={{ opacity: 0.2, color: '#002891' }} />
                <Symbol type="triangle" size={18} style={{ opacity: 0.2, color: '#002891' }} />
                <Symbol type="x" size={18} style={{ opacity: 0.2, color: '#002891' }} />
              </div>
            }
          />

          {/* Card 3: Sleeping with AirPods */}
          <InterestCard
            icon={
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M16 32 C16 20, 20 12, 28 12 C32 12, 34 16, 34 20" />
                <circle cx="34" cy="24" r="4" />
                <line x1="30" y1="24" x2="34" y2="24" />
              </svg>
            }
            title="SLEEPING WITH AIRPODS"
            body="yup i do sleep with airpod any problem???"
            tag="LIFESTYLE"
            decoration={
              <div className="flex flex-col gap-1 items-end">
                <span className="font-display text-deep-blue/20 text-lg">Z</span>
                <span className="font-display text-deep-blue/15 text-xl">Z</span>
                <span className="font-display text-deep-blue/10 text-2xl">Z</span>
              </div>
            }
          />
        </div>
      </div>
    </section>
  );
}
