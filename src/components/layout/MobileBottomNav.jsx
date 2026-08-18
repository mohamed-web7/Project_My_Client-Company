import { NavLink } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Icon from '../ui/Icon.jsx';
import nav from '../../data/nav.js';
import './MobileBottomNav.css';

/**
 * <MobileBottomNav>
 * App-grade bottom navigation for < 1024px (§13).
 *
 * Every item is a real route, icon + label, with a ≥48px touch target and a
 * brand-blue active state carried by BOTH colour and a top rule — colour is
 * never the only state signal (§50).
 */
export default function MobileBottomNav() {
  const { t } = useLanguage();

  return (
    <nav className="bottom-nav" aria-label={t('a11y.mobileNav')}>
      <ul className="bottom-nav__list">
        {nav.bottom.map((item) => (
          <li key={item.id} className="bottom-nav__item">
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `bottom-nav__link ${isActive ? 'is-active' : ''}`}
            >
              <span className="bottom-nav__icon">
                <Icon name={`nav-${item.id}`} size={23} />
              </span>
              <span className="bottom-nav__label">{t(item.labelKey)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
