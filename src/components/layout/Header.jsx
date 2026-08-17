import { useState } from 'react';
import PropTypes from 'prop-types';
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

export default function Header() {
  const { t } = useLanguage();
  const y = useScrollPosition();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const scrolled = y > 8;

  return (
    <>
      <header
        className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
        role="banner"
      >
        <div className="container site-header__row">
          <Link to="/" className="site-header__brand" aria-label={site.name}>
            <img
              src={site.logoPath}
              alt=""
              className="site-header__logo"
              width="32"
              height="32"
              loading="eager"
              decoding="async"
            />
            <span className="site-header__brand-name">{site.name}</span>
          </Link>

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
                      {t(item.labelKey)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="site-header__actions">
            <LanguageSwitcher variant={isDesktop ? 'full' : 'compact'} />
            {isDesktop && (
              <Button to="/contact" variant="primary" size="sm">
                {t('nav.quote')}
              </Button>
            )}
            {!isDesktop && (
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

Header.propTypes = {};
