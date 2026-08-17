import { useRef } from 'react';
import PropTypes from 'prop-types';

import { useLanguage } from './LanguageContext.jsx';
import Icon from '../components/ui/Icon.jsx';
import './LanguageSwitcher.css';

export default function LanguageSwitcher({ variant = 'full' }) {
  const { lang, languages, setLang } = useLanguage();
  const detailsRef = useRef(null);

  function onChange(e) {
    setLang(e.target.value);
    // Close the <details> after selection (mobile / desktop).
    if (detailsRef.current) detailsRef.current.open = false;
  }

  const current = languages.find((l) => l.code === lang) || languages[0];

  return (
    <details ref={detailsRef} className={`lang-switcher lang-switcher--${variant}`}>
      <summary
        className="lang-switcher__summary"
        aria-label={`${current.code.toUpperCase()} — change language`}
      >
        <Icon name="globe" size={16} className="lang-switcher__icon" />
        <span className="lang-switcher__current">{current.code.toUpperCase()}</span>
        <Icon name="chevron-down" size={14} className="lang-switcher__chevron" />
      </summary>
      <div className="lang-switcher__menu" role="menu">
        {languages.map((l) => (
          <button
            key={l.code}
            type="button"
            role="menuitemradio"
            aria-checked={l.code === lang}
            className={`lang-switcher__option ${l.code === lang ? 'is-active' : ''}`}
            onClick={() => onChange({ target: { value: l.code } })}
          >
            <span className="lang-switcher__option-code">{l.code.toUpperCase()}</span>
            <span className="lang-switcher__option-label">{l.label}</span>
            {l.code === lang && <Icon name="check" className="lang-switcher__option-check" />}
          </button>
        ))}
      </div>
    </details>
  );
}

LanguageSwitcher.propTypes = {
  variant: PropTypes.oneOf(['full', 'compact']),
};
