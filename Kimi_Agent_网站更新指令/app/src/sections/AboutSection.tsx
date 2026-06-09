import { StatCard } from '../components/StatCard';
import { Symbol } from '../components/Symbol';
import { useSectionEntrance } from '../hooks/useSectionEntrance';

export function AboutSection() {
  const sectionRef = useSectionEntrance('.entrance-item', 0.12);
  const cardsRef = useSectionEntrance('.stat-card', 0.15);

  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-16">
          {/* Left column - bio */}
          <div ref={sectionRef}>
            <h2 className="entrance-item font-display font-semibold text-6xl md:text-7xl lg:text-8xl text-deep-blue tracking-tight">
              ABOUT ME
            </h2>
            <hr className="entrance-item border-card-border my-8" />
            <p className="entrance-item text-lg text-black leading-relaxed mb-6">
              Hellu im Qwen or khoii whatever you called me and...well 19 and counting
              down to 20 which basically means im in my almost adult era plus i spend
              way too much time writing scripts that may or may not be useful
            </p>
            <p className="entrance-item text-lg text-black leading-relaxed">
              this website exists because i felt like it n its where i dump my
              thoughts &amp; show off things I've made
            </p>
          </div>

          {/* Right column - stat cards */}
          <div ref={cardsRef} className="flex flex-col gap-6">
            <div className="stat-card">
              <StatCard
                label="CURRENT AGE"
                value="19"
                sub="turning 20 this year"
                icon={<Symbol type="concentric" size={24} />}
              />
            </div>
            <div className="stat-card">
              <StatCard
                label="ENERGY"
                value="CHILL GUY"
                sub=""
                icon={<Symbol type="circle" size={24} />}
              />
            </div>
            <div className="stat-card">
              <StatCard
                label="CURRENTLY"
                value="VIBING"
                sub="to K-pop at 2am"
                icon={<Symbol type="hash" size={24} />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
