import { useLanguage } from './LanguageContext.jsx';

/**
 * Thin re-export hook for ergonomic use inside components:
 *   const { t, tc, tn, lang, dir, setLang } = useTranslation();
 */
export default function useTranslation() {
  return useLanguage();
}
