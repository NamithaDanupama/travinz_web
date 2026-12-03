'use client';

import { useEffect, useRef } from 'react';

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    let rafId: number;

    import('lenis').then(({ default: Lenis }) => {
      const lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        touchMultiplier: 1.5,
        infinite: false,
        smoothWheel: true,
      });

      lenisRef.current = lenis;
      if (typeof window !== 'undefined') {
        (window as any).lenis = lenis;
      }

      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);

      // Smooth scroll for hash anchor clicks
      const handleAnchorClick = (e: MouseEvent) => {
        const target = (e.target as HTMLElement)?.closest('a');
        if (!target) return;
        const href = target.getAttribute('href');
        if (href && (href.startsWith('#') || href.startsWith('/#'))) {
          const hash = href.startsWith('/#') ? href.substring(1) : href;
          if (hash && hash !== '#') {
            const el = document.querySelector(hash);
            if (el) {
              e.preventDefault();
              lenis.scrollTo(el as HTMLElement, { offset: -90, duration: 1.1 });
            }
          }
        }
      };

      document.addEventListener('click', handleAnchorClick);

      return () => {
        document.removeEventListener('click', handleAnchorClick);
      };
    });

    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      lenisRef.current?.destroy();
      if (typeof window !== 'undefined') {
        delete (window as any).lenis;
      }
    };
  }, []);

  return <>{children}</>;
}
