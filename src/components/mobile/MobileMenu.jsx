import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { useLocation, useNavigate } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import nav from '../../data/nav.js';
import './MobileMenu.css';

/**
 * <MobileMenu>
 * Editorial numbered drawer — used on screens < 1024px.
 * Focus trap, ESC close, scroll-lock. Numbered nav (01 / 02 …) reinforces
 * the editorial direction.
 */
export default function MobileMenu({ open, onClose, currentPath }) {
  const { t, lang, setLang } = useLanguage();
  const navigate = useNavigate();
  const ref = useRef(null);
  const firstRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const id = window.setTimeout(() => firstRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(id);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(e) {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      if (e.key === 'Tab' && ref.current) {
        const focusables = ref.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  function handleNav(to) {
    onClose();
    navigate(to);
  }

  const langs = [
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'AR' },
  ];

  return (
    <>
      <div
        className={`mobile-menu-scrim ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={ref}
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t('common.menu')}
        aria-hidden={!open}
      >
        <div className="mobile-menu__top">
          <span className="mobile-menu__title">{t('common.menu')}</span>
          <button
            type="button"
            className="mobile-menu__close"
            onClick={onClose}
            aria-label={t('common.closeMenu')}
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <ul className="mobile-menu__list">
          {nav.primary.map((item, i) => (
            <li key={item.id} className="mobile-menu__item">
              <button
                ref={i === 0 ? firstRef : undefined}
                type="button"
                className={`mobile-menu__link ${currentPath === item.to ? 'is-active' : ''}`}
                onClick={() => handleNav(item.to)}
              >
                <span className="mobile-menu__link-num">{String(i + 1).padStart(2, '0')}</span>
                <span>{t(item.labelKey)}</span>
                <Icon name="chevron" size={18} className="mobile-menu__link-arrow icon-chevron" />
              </button>
            </li>
          ))}
        </ul>

        <div className="mobile-menu__cta">
          <Button to="/contact" variant="primary" size="lg" fullWidth iconRight="arrow" onClick={onClose}>
            {t('nav.quote')}
          </Button>
          <div className="mobile-menu__lang" role="group" aria-label={t('common.language')}>
            {langs.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLang(l.code)}
                className={l.code === lang ? 'is-active' : ''}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

MobileMenu.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  currentPath: PropTypes.string,
};
