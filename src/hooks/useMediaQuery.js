import { useEffect, useState } from 'react';

/**
 * useMediaQuery
 * Returns true when the given media query matches. SSR-safe.
 *
 * @param {string} query  e.g. '(min-width: 1024px)'
 * @returns {boolean}
 */
export default function useMediaQuery(query) {
  const isClient = typeof window !== 'undefined' && typeof window.matchMedia === 'function';
  const [matches, setMatches] = useState(() => {
    if (!isClient) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!isClient) return undefined;
    const mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    // Modern API
    if (mql.addEventListener) mql.addEventListener('change', onChange);
    else mql.addListener(onChange);
    return () => {
      if (mql.removeEventListener) mql.removeEventListener('change', onChange);
      else mql.removeListener(onChange);
    };
  }, [isClient, query]);

  return matches;
}
