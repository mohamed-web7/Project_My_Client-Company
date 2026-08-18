import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import LanguageSwitcher from '../../i18n/LanguageSwitcher.jsx';
import useScrollPosition from '../../hooks/useScrollPosition.js';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import VisuallyHidden from '../ui/VisuallyHidden.jsx';
import MobileMenu from '../mobile/MobileMenu.jsx';
import nav from '../../data/nav.js';
import site from '../../data/site.js';
import './Header.css';

/**
 * <Header>
 * Premium corporate header. Generous spacing, refined proportions, subtle
 * scroll behavior. Logo-led with strong typographic brand block.
 *
 * Desktop >= 1024px: full nav, language switcher, CTA, hairline border.
 * Mobile < 1024px:   compact logo + menu trigger + language switcher.
 */
export default function Header() {
  const { t, lang } = useLanguage();
  const y = useScrollPosition();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const scrolled = y > 12;

  // Close the mobile drawer on route change OR live language switch.
  useEffect(() => { setMenuOpen(false); }, [location.pathname, lang]);

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
        role="banner"
      >
        <div className="container site-header__row">
          {/* Brand block — typographic presence with logo mark */}
          <Link to="/" className="site-header__brand" aria-label={site.name}>
            <span className="site-header__logo" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
                <rect width="32" height="32" rx="6" fill="#071522" />
                <path d="M9 9 L23 9 L23 13 L13 13 L13 17 L21 17 L21 21 L13 21 L13 23 L23 23" stroke="#1677B8" strokeWidth="2.4" strokeLinecap="square" fill="none"/>
              </svg>
            </span>
            <span className="site-header__brand-name">
              <span className="site-header__brand-name-1">FEIYU</span>
              <span className="site-header__brand-name-2">INDUSTRIE</span>
            </span>
          </Link>

          {/* Desktop nav */}
          {isDesktop && (
            <nav className="site-header__nav" aria-label="Primary">
              <ul className="site-header__nav-list">
                {nav.primary.map((item) => (
                  <li key={item.id} className="site-header__nav-item">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `site-header__nav-link ${isActive ? 'is-active' : ''}`
                      }
                    >
                      <span>{t(item.labelKey)}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="site-header__actions">
            {isDesktop && <LanguageSwitcher variant="full" />}
            {isDesktop && (
              <Button to="/contact" variant="primary" size="md">
                {t('nav.quote')}
              </Button>
            )}
            {!isDesktop && (
              <>
                <LanguageSwitcher variant="compact" />
                <button
                  type="button"
                  className="site-header__menu-btn"
                  aria-label={t('common.openMenu')}
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen(true)}
                >
                  <Icon name="menu" size={22} />
                  <VisuallyHidden>{t('common.openMenu')}</VisuallyHidden>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentPath={location.pathname}
      />
    </>
  );
}
