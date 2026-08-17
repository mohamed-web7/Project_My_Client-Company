import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * useLocalStorage
 * Persistent state backed by window.localStorage. Falls back to the initial
 * value if storage is unavailable (private mode, blocked, SSR).
 *
 * @template T
 * @param {string} key
 * @param {T} initialValue
 * @returns {[T, (v: T | ((prev: T) => T)) => void]}
 */
export default function useLocalStorage(key, initialValue) {
  const isClient = typeof window !== 'undefined';
  const [value, setValue] = useState(() => {
    if (!isClient) return initialValue;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null || raw === undefined) return initialValue;
      return JSON.parse(raw);
    } catch {
      return initialValue;
    }
  });

  // Keep a ref to the latest value so the storage write effect doesn't
  // re-fire every render.
  const valueRef = useRef(value);
  useEffect(() => { valueRef.current = value; }, [value]);

  // Cross-tab sync.
  useEffect(() => {
    if (!isClient) return undefined;
    function onStorage(e) {
      if (e.key !== key || e.newValue === null) return;
      try {
        setValue(JSON.parse(e.newValue));
      } catch {
        /* ignore */
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [isClient, key]);

  const set = useCallback((next) => {
    setValue((prev) => {
      const resolved = typeof next === 'function' ? next(prev) : next;
      if (isClient) {
        try { window.localStorage.setItem(key, JSON.stringify(resolved)); } catch { /* ignore */ }
      }
      return resolved;
    });
  }, [isClient, key]);

  return [value, set];
}
