import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import LanguageSwitcher from '../../i18n/LanguageSwitcher.jsx';
import useScrollPosition from '../../hooks/useScrollPosition.js';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import MobileMenu from '../mobile/MobileMenu.jsx';
import nav from '../../data/nav.js';
import site from '../../data/site.js';
import './Header.css';

/**
 * <Header>
 * Quiet, premium corporate header.
 *
 * Layout contract — the header must NEVER exceed the viewport (§11):
 *   [ brand ] [ ······ nav (shrinkable, centred) ······ ] [ lang | CTA ]
 *
 * The middle column is the only flexible track and is allowed to shrink; the
 * brand and the action cluster are `flex: none`. The CTA can therefore never be
 * pushed out of frame, which was the previous failure at 1024–1366px.
 *
 * Below 1024px the nav collapses into <MobileMenu>. The real FEIYU brand mark
 * is used at every size — never a substituted or generated logo.
 */
export default function Header() {
  const { t, lang } = useLanguage();
  const y = useScrollPosition();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const scrolled = y > 8;

  // Single owner of the "drawer is closed" invariant: any route change or
  // language switch resets it. MobileMenu does not duplicate this.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, lang]);

  // A resize past the desktop breakpoint must not leave an orphaned drawer
  // holding the scroll lock.
  useEffect(() => {
    if (isDesktop) setMenuOpen(false);
  }, [isDesktop]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} role="banner">
        <div className="container site-header__row">
          <Link to="/" className="site-header__brand" aria-label={`${site.name} — ${t('nav.home')}`}>
            <img
              src={site.logo}
              alt=""
              className="site-header__logo"
              width="40"
              height="40"
              decoding="async"
            />
            <span className="site-header__wordmark">
              <span className="site-header__wordmark-1">FEIYU</span>
              <span className="site-header__wordmark-2">INDUSTRIE</span>
            </span>
          </Link>

          {isDesktop && (
            <nav className="site-header__nav" aria-label={t('a11y.primaryNav')}>
              <ul className="site-header__nav-list">
                {nav.primary.map((item) => (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `site-header__nav-link ${isActive ? 'is-active' : ''}`
                      }
                    >
                      {t(item.labelKey)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="site-header__actions">
            <LanguageSwitcher variant={isDesktop ? 'full' : 'compact'} />

            {isDesktop ? (
              <Button to="/contact" variant="primary" size="md" className="site-header__cta">
                {t('nav.quote')}
              </Button>
            ) : (
              <button
                type="button"
                className="site-header__menu-btn"
                aria-label={t('common.openMenu')}
                aria-expanded={menuOpen}
                aria-controls="mobile-drawer"
                onClick={() => setMenuOpen(true)}
              >
                <Icon name="menu" size={22} />
              </button>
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
