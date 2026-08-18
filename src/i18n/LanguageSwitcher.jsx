import { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';

import { useLanguage } from './LanguageContext.jsx';
import './LanguageSwitcher.css';

/**
 * <LanguageSwitcher>
 * Premium language picker. Restrained pill on desktop, single code on
 * mobile. Closes on outside click / ESC / selection. Changes to the new
 * language close any open mobile drawer (handled inside MobileMenu).
 */
export default function LanguageSwitcher({ variant = 'full' }) {
  const { lang, languages, setLang } = useLanguage();
  const detailsRef = useRef(null);

  // Close on outside click.
  useEffect(() => {
    function onDocClick(e) {
      const node = detailsRef.current;
      if (!node || !node.open) return;
      if (!node.contains(e.target)) node.open = false;
    }
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Close on ESC.
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && detailsRef.current?.open) detailsRef.current.open = false;
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  function select(code) {
    setLang(code);
    if (detailsRef.current) detailsRef.current.open = false;
  }

  const current = languages.find((l) => l.code === lang) || languages[0];

  return (
    <details ref={detailsRef} className={`lang-switcher lang-switcher--${variant}`}>
      <summary
        className="lang-switcher__summary"
        aria-label={`${current.code.toUpperCase()} — change language`}
      >
        <span className="lang-switcher__current">{current.code.toUpperCase()}</span>
        {variant === 'full' && (
          <>
            <span className="lang-switcher__sep" aria-hidden="true" />
            <span className="lang-switcher__chevron" aria-hidden="true">
              <svg viewBox="0 0 12 8" width="10" height="6" fill="none">
                <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
              </svg>
            </span>
          </>
        )}
      </summary>
      <div className="lang-switcher__menu" role="menu">
        {languages.map((l) => (
          <button
            key={l.code}
            type="button"
            role="menuitemradio"
            aria-checked={l.code === lang}
            className={`lang-switcher__option ${l.code === lang ? 'is-active' : ''}`}
            onClick={() => select(l.code)}
          >
            <span className="lang-switcher__option-code">{l.code.toUpperCase()}</span>
            <span className="lang-switcher__option-label">{l.label}</span>
          </button>
        ))}
      </div>
    </details>
  );
}

LanguageSwitcher.propTypes = {
  variant: PropTypes.oneOf(['full', 'compact']),
};
