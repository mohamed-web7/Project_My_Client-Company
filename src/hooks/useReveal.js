import { useEffect, useRef, useState } from 'react';
import usePrefersReducedMotion from './usePrefersReducedMotion.js';

/**
 * useReveal
 * Returns [ref, visible]. Mount the ref on a container; the container gets
 * a `data-revealed="true"` attribute (or use the `visible` boolean) once it
 * scrolls into view, then stays revealed. Respects prefers-reduced-motion
 * (immediately visible if reduced).
 *
 * @param {{ threshold?: number, rootMargin?: string, once?: boolean }} [opts]
 * @returns {[import('react').RefObject<HTMLElement>, boolean]}
 */
export default function useReveal(opts = {}) {
  const { threshold = 0.12, rootMargin = '0px 0px -8% 0px', once = true } = opts;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) { setVisible(true); return undefined; }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) io.disconnect();
          } else if (!once) {
            setVisible(false);
          }
        }
      },
      { threshold, rootMargin },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [reduced, threshold, rootMargin, once]);

  return [ref, visible];
}
