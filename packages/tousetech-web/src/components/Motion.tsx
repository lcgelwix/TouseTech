'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Smooth scrolling and scroll reveals for anything marked data-reveal.
 * The page is complete without it: the libraries load after first paint, only
 * content still below the screen is animated, and visitors who ask for reduced
 * motion never download them.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop: (() => void) | undefined;
    let cancelled = false;

    async function start() {
      const [{ gsap }, { ScrollTrigger }, { default: Lenis }] =
        await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
          import('lenis'),
        ]);
      if (cancelled || reduced.matches) return;

      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({ anchors: { offset: -68 } });
      const tick = (seconds: number) => lenis.raf(seconds * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const below = gsap.utils
        .toArray<HTMLElement>('[data-reveal]')
        .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
      const ctx = gsap.context(() => {
        if (below.length === 0) return;
        gsap.set(below, { opacity: 0, y: 20 });
        ScrollTrigger.batch(below, {
          // As soon as a tenth of it is on screen.
          start: '10% bottom',
          once: true,
          onEnter: (els) =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: 'power3.out',
              stagger: 0.05,
              clearProps: 'opacity,transform',
            }),
        });
      });
      // Tabbing to something, or printing, must never land on hidden content.
      const show = (els: HTMLElement[]) => {
        gsap.killTweensOf(els);
        gsap.set(els, { clearProps: 'opacity,transform' });
      };
      const onFocus = (e: FocusEvent) => {
        const el = (e.target as Element).closest<HTMLElement>('[data-reveal]');
        if (el) show([el]);
      };
      const onPrint = () => show(below);
      document.addEventListener('focusin', onFocus);
      window.addEventListener('beforeprint', onPrint);

      stop = () => {
        document.removeEventListener('focusin', onFocus);
        window.removeEventListener('beforeprint', onPrint);
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    }

    const onChange = () => {
      stop?.();
      stop = undefined;
      if (!reduced.matches) start();
    };
    if (!reduced.matches) start();
    reduced.addEventListener('change', onChange);

    return () => {
      cancelled = true;
      reduced.removeEventListener('change', onChange);
      stop?.();
    };
  }, [pathname]);

  return null;
}
