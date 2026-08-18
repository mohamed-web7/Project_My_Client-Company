import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';

import en from './translations/en.js';
import fr from './translations/fr.js';
import ar from './translations/ar.js';
import { SUPPORTED_LANGUAGES, isRtlLocale } from './plural.js';
import useLocalStorage from '../hooks/useLocalStorage.js';

const STORAGE_KEY = 'feiyu.lang';

const TRANSLATIONS = { en, fr, ar };

const LanguageContext = createContext(null);

/**
 * Walk a dotted path against an object. Returns undefined if anything is missing.
 * @param {object} obj
 * @param {string} path
 */
function resolvePath(obj, path) {
  if (!path || typeof path !== 'string') return undefined;
  const parts = path.split('.');
  let cur = obj;
  for (const part of parts) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

/**
 * Humanize a missing key so the UI never displays a raw translation key.
 * Example: "home.credibility.title" -> "Title"
 */
function humanizeKey(key) {
  if (!key) return '';
  const last = String(key).split('.').pop() || String(key);
  return last
    .replace(/[_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^./, (c) => c.toUpperCase());
}

export function LanguageProvider({ children, defaultLang = 'en' }) {
  const [lang, setLangRaw] = useLocalStorage(STORAGE_KEY, defaultLang);

  // Clamp to a known language.
  const safeLang = useMemo(
    () => (TRANSLATIONS[lang] ? lang : defaultLang),
    [lang, defaultLang],
  );

  const dir = isRtlLocale(safeLang) ? 'rtl' : 'ltr';

  // Sync html[lang] and html[dir] on every language change. The initial sync
  // happens in main.jsx from localStorage synchronously, before React mounts,
  // to prevent FOUC on Arabic reloads.
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = safeLang;
    document.documentElement.dir = dir;
  }, [safeLang, dir]);

  const setLang = useCallback((next) => {
    setLangRaw(TRANSLATIONS[next] ? next : defaultLang);
  }, [setLangRaw, defaultLang]);

  /**
   * Look up a key with two-level fallback (current -> en -> "[[key]]").
   * @param {string} key
   * @param {Record<string, any>} [vars]  Optional interpolation vars: { name, count, ... }
   */
  const t = useCallback((key, vars) => {
    const current = resolvePath(TRANSLATIONS[safeLang], key);
    const fallback = current !== undefined ? current : resolvePath(TRANSLATIONS.en, key);
    let value = fallback !== undefined ? fallback : humanizeKey(key);
    if (vars && typeof value === 'string') {
      value = value.replace(/\{\{\s*(\w+)\s*\}\}/g, (m, name) => {
        if (Object.prototype.hasOwnProperty.call(vars, name)) {
          return String(vars[name]);
        }
        return m;
      });
    }
    return value;
  }, [safeLang]);

  /**
   * Plural-aware lookup. key is a base key whose translation object has
   * children like `one`, `two`, `few`, `many`, `other`. Falls back to the
   * active language's `other`, then English `other`, then `[[key]]`.
   *
   * @param {string} key
   * @param {{ count: number, locale?: string }} opts
   */
  const tc = useCallback((key, opts) => {
    const { count, locale } = opts || {};
    const num = Number(count) || 0;
    const catLocale = locale || (safeLang === 'ar' ? 'ar' : safeLang === 'fr' ? 'fr' : 'en');
    let rule;
    try { rule = new Intl.PluralRules(catLocale).select(num); }
    catch { rule = 'other'; }

    const base = resolvePath(TRANSLATIONS[safeLang], key);
    const enBase = resolvePath(TRANSLATIONS.en, key);

    let value;
    if (base && typeof base === 'object') {
      value = base[rule] ?? base.other;
    }
    if (value === undefined && enBase && typeof enBase === 'object') {
      value = enBase[rule] ?? enBase.other;
    }
    if (value === undefined) value = humanizeKey(key);
    return String(value).replace('{{count}}', String(num));
  }, [safeLang]);

  /**
   * Direct raw resolver (returns the object node, useful for arrays).
   * Falls back to English, then undefined.
   */
  const tn = useCallback((key) => {
    const cur = resolvePath(TRANSLATIONS[safeLang], key);
    if (cur !== undefined) return cur;
    return resolvePath(TRANSLATIONS.en, key);
  }, [safeLang]);

  const value = useMemo(() => ({
    lang: safeLang,
    dir,
    languages: SUPPORTED_LANGUAGES,
    setLang,
    t,
    tc,
    tn,
  }), [safeLang, dir, setLang, t, tc, tn]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

LanguageProvider.propTypes = {
  children: PropTypes.node,
  defaultLang: PropTypes.oneOf(['en', 'fr', 'ar']),
};

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}

export default LanguageContext;
