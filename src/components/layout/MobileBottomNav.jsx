import { NavLink } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Icon from '../ui/Icon.jsx';
import nav from '../../data/nav.js';
import './MobileBottomNav.css';

/**
 * Premium app-style bottom navigation. Five fixed items with strong
 * iconography (24px refined SVG), generous touch targets, brand-blue
 * active state, subtle top tick. RTL-aware.
 */
export default function MobileBottomNav() {
  const { t } = useLanguage();
  return (
    <nav className="mobile-bottom-nav" aria-label="Primary mobile">
      <ul className="mobile-bottom-nav__list">
        {nav.bottom.map((item) => (
          <li key={item.id} className="mobile-bottom-nav__item">
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `mobile-bottom-nav__link ${isActive ? 'is-active' : ''}`
              }
              aria-label={t(item.labelKey)}
            >
              <span className="mobile-bottom-nav__icon" aria-hidden="true">
                <Icon name={`nav-${item.id}`} size={22} />
              </span>
              <span className="mobile-bottom-nav__label">{t(item.labelKey)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
