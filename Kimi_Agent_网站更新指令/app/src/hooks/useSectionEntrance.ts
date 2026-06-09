import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useSectionEntrance(
  selector: string = '.entrance-item',
  stagger: number = 0.12
) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(selector);
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(items, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
        stagger: stagger,
        scrollTrigger: {
          trigger: container,
          start: 'top bottom-=10%',
          toggleActions: 'play none none none',
        },
      });
    }, container);

    return () => ctx.revert();
  }, [selector, stagger]);

  return containerRef;
}
