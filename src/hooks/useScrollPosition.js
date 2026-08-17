import { useEffect, useState } from 'react';

/**
 * useScrollPosition
 * Reports the current window.scrollY (rounded). Throttled with rAF to avoid
 * forcing layout on every scroll event.
 * @returns {number}
 */
export default function useScrollPosition() {
  const [y, setY] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let frame = 0;
    let mounted = true;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!mounted) return;
        setY(Math.round(window.scrollY));
      });
    };
    setY(Math.round(window.scrollY));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      mounted = false;
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return y;
}
