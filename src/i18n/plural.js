/**
 * Intl.PluralRules wrapper for plural-aware translation lookups.
 *
 * We return the standard CLDR plural categories for the active language:
 *   - 'zero', 'one', 'two', 'few', 'many', 'other' (Arabic has all six)
 *   - 'one', 'many', 'other' (French)
 *   - 'one', 'other' (English)
 *
 * The translation file may define any subset; missing categories fall back
 * to 'other' (or English 'other' as last resort).
 */

const pluralRules = new Map();
const fallbackRule = new Intl.PluralRules('en');

function getRule(locale) {
  if (!pluralRules.has(locale)) {
    try {
      pluralRules.set(locale, new Intl.PluralRules(locale));
    } catch {
      pluralRules.set(locale, fallbackRule);
    }
  }
  return pluralRules.get(locale);
}

export function pluralCategory(locale, count) {
  return getRule(locale).select(count);
}

const RTL_LOCALES = new Set(['ar', 'he', 'fa', 'ur']);

export function isRtlLocale(locale) {
  if (!locale) return false;
  return RTL_LOCALES.has(locale.split('-')[0]);
}

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English',  dir: 'ltr' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'ar', label: 'العربية',  dir: 'rtl' },
];
