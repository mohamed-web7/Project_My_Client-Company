import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import nav from '../../data/nav.js';
import './MobileMenu.css';

const SCROLL_LOCK_CLASS = 'is-scroll-locked';

/**
 * <MobileMenu>
 * Slide-in navigation drawer for < 1024px.
 *
 * STATE OWNERSHIP (this is what was broken before)
 * ------------------------------------------------
 * `open` is owned entirely by <Header>. This component never calls onClose()
 * from a route/language effect of its own — it used to, and the duplicated
 * ownership made the close path non-deterministic. Here every close is an
 * explicit user action (X, backdrop, Escape, nav pick, language pick) or a
 * Header-level reset (route change, language change, resize to desktop).
 *
 * Closes reliably on: X · backdrop · Escape · nav selection · language
 * selection · route change · resize to desktop.
 *
 * The scroll lock is released in the effect cleanup, so it cannot survive the
 * drawer under any close path — including unmount.
 */
export default function MobileMenu({ open, onClose, currentPath }) {
  const { t, lang, languages, setLang } = useLanguage();
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const firstItemRef = useRef(null);
  const lastFocusedRef = useRef(null);

  /* Scroll lock + focus management. Cleanup is unconditional, which is what
     guarantees the page is never left unscrollable behind a stale backdrop. */
  useEffect(() => {
    if (!open) return undefined;

    lastFocusedRef.current = document.activeElement;
    document.documentElement.classList.add(SCROLL_LOCK_CLASS);

    const focusTimer = window.setTimeout(() => firstItemRef.current?.focus(), 90);

    return () => {
      document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
      window.clearTimeout(focusTimer);
      // Return focus to whatever opened the drawer (the menu button).
      const previous = lastFocusedRef.current;
      if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
        previous.focus();
      }
    };
  }, [open]);

  /* Escape to close, Tab to cycle inside the panel. */
  useEffect(() => {
    if (!open) return undefined;

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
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

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  function handleNav(to) {
    onClose();
    navigate(to);
  }

  /* Selecting a language closes the drawer explicitly. Relying on a
     language-change effect to do it was the fragile path — a direction flip
     while the panel is mounted is exactly when it must not be left open. */
  function handleLang(code) {
    if (code !== lang) setLang(code);
    onClose();
  }

  return (
    <>
      <div
        className={`drawer-scrim ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="mobile-drawer"
        ref={panelRef}
        className={`drawer ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t('common.menu')}
        /* inert removes the whole subtree from focus + a11y trees while
           closed, so the hidden panel can never be tabbed into. */
        inert={open ? undefined : ''}
      >
        <div className="drawer__top">
          <span className="drawer__title">{t('common.menu')}</span>
          <button
            type="button"
            className="drawer__close"
            onClick={onClose}
            aria-label={t('common.closeMenu')}
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <nav className="drawer__nav" aria-label={t('a11y.primaryNav')}>
          <ul className="drawer__list">
            {nav.primary.map((item, i) => (
              <li key={item.id}>
                <button
                  ref={i === 0 ? firstItemRef : undefined}
                  type="button"
                  className={`drawer__link ${currentPath === item.to ? 'is-active' : ''}`}
                  onClick={() => handleNav(item.to)}
                  aria-current={currentPath === item.to ? 'page' : undefined}
                >
                  <span className="drawer__link-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="drawer__link-label">{t(item.labelKey)}</span>
                  <Icon name="arrow" size={18} className="drawer__link-arrow icon-dir" />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer__foot">
          <Button to="/contact" variant="primary" size="lg" fullWidth onClick={onClose}>
            {t('nav.quote')}
          </Button>

          <div className="drawer__lang" role="group" aria-label={t('common.language')}>
            {languages.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => handleLang(l.code)}
                className={`drawer__lang-btn ${l.code === lang ? 'is-active' : ''}`}
                aria-pressed={l.code === lang}
              >
                {l.code.toUpperCase()}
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
