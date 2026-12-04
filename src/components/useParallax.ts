import { useEffect } from 'react';
import type { jarallax as Jarallax } from 'jarallax';

export default function useParallax() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.jarallax');
    if (!elements.length) {
      return;
    }

    let instance: typeof Jarallax | undefined;
    let cancelled = false;

    void import('jarallax').then(({ jarallax }) => {
      if (!cancelled) {
        jarallax(elements, { speed: 0.2 });
        instance = jarallax;
      }
    });

    return () => {
      cancelled = true;
      instance?.(elements, 'destroy');
    };
  }, []);
}
