import { useState, useCallback } from 'react';
import { useLenisInstance } from '../hooks/useLenis';

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenisInstance();

  const scrollTo = useCallback(
    (target: string) => {
      if (lenis) {
        lenis.scrollTo(target);
      } else {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      setMenuOpen(false);
    },
    [lenis]
  );

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex items-center justify-between">
        <span className="text-label text-deep-blue tracking-widest">QWEN</span>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollTo('#about')}
            className="text-body-small text-deep-blue link-underline hover:text-muted-text transition-colors duration-200"
          >
            About
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            className="text-body-small text-deep-blue link-underline hover:text-muted-text transition-colors duration-200"
          >
            Say Hi
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-body-small text-deep-blue"
          onClick={() => setMenuOpen(true)}
        >
          Menu
        </button>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          style={{ animation: 'fadeIn 0.3s ease forwards' }}
        >
          <button
            className="absolute top-5 right-6 text-body-small text-deep-blue"
            onClick={() => setMenuOpen(false)}
          >
            Close
          </button>
          <button
            onClick={() => scrollTo('#about')}
            className="font-display font-medium text-4xl text-deep-blue mb-8"
          >
            About
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            className="font-display font-medium text-4xl text-deep-blue"
          >
            Say Hi
          </button>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}
