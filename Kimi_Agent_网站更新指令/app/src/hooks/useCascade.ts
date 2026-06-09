import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Splitting from 'splitting';
import 'splitting/dist/splitting.css';
import 'splitting/dist/splitting-cells.css';

gsap.registerPlugin(ScrollTrigger);

type CascadeOptions = {
  by?: 'chars' | 'words';
  maxSpread?: number;
  maxSpreadMobile?: number;
};

export function useCascade(
  ref: React.RefObject<HTMLElement | null>,
  options: CascadeOptions = {}
) {
  const {
    by = 'chars',
    maxSpread = 250,
    maxSpreadMobile = 150,
  } = options;

  const triggersRef = useRef<ScrollTrigger[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let splittingInstance: ReturnType<typeof Splitting>;

    const init = () => {
      // Kill previous triggers
      triggersRef.current.forEach((st) => st.kill());
      triggersRef.current = [];

      // Run Splitting
      splittingInstance = Splitting({
        target: el,
        by: by,
      });

      const result = splittingInstance[0];
      if (!result) return;

      const items = (by === 'chars' ? result.chars : result.words) as HTMLElement[] | undefined;
      if (!items || items.length === 0) return;

      const currentMaxSpread = window.innerWidth < 768 ? maxSpreadMobile : maxSpread;
      const textElement = el;
      const wrapperOffsetLeft = textElement.offsetLeft;
      const viewportCenter = window.innerWidth / 2;

      items.forEach((item) => {
        // Wrap item in inline-block container if not already
        const parent = item.parentElement;
        if (!parent) return;

        // Ensure the char/word wrapper has display: inline-block
        if (item.style.display !== 'inline-block') {
          item.style.display = 'inline-block';
        }

        const elementCenter =
          item.offsetLeft + item.offsetWidth / 2 - wrapperOffsetLeft;
        const centerDistance = Math.abs(viewportCenter - elementCenter);
        const spread =
          (centerDistance / (window.innerWidth / 2)) * currentMaxSpread;
        const direction = elementCenter < viewportCenter ? -1 : 1;

        const tx = spread * direction;

        // Use the item's direct parent (the word/char wrapper from Splitting)
        const charWrapper = item.closest('.word, .char') as HTMLElement;
        if (!charWrapper) return;

        // Make sure the wrapper is inline-block
        charWrapper.style.display = 'inline-block';

        gsap.set(charWrapper, { x: tx });

        const tween = gsap.to(charWrapper, {
          x: 0,
          duration: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: textElement,
            start: 'top bottom+=30%',
            end: 'top top+=10%',
            scrub: true,
          },
        });

        if (tween.scrollTrigger) {
          triggersRef.current.push(tween.scrollTrigger);
        }
      });
    };

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(init, 100);

    const handleResize = () => {
      clearTimeout(timeoutId);
      setTimeout(init, 150);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('resize', handleResize);
      triggersRef.current.forEach((st) => st.kill());
      triggersRef.current = [];
    };
  }, [ref, by, maxSpread, maxSpreadMobile]);
}
