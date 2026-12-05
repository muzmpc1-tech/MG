'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { setLenis, getLenis, scrollToId } from '@/lib/scroll';

export default function SmoothScroll({ children }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95 });
    setLenis(lenis);
    let frame;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // On route change: jump to the hash target, or reset to top.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const t = setTimeout(() => scrollToId(hash), 350);
      return () => clearTimeout(t);
    }
    getLenis()?.scrollTo(0, { immediate: true });
    return undefined;
  }, [pathname]);

  return children;
}
