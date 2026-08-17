import { NavLink } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Icon from '../ui/Icon.jsx';
import nav from '../../data/nav.js';
import './MobileBottomNav.css';

const ICON_BY_ID = {
  home: 'layers',
  products: 'shield',
  applications: 'factory',
  contact: 'mail',
  more: 'menu',
};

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
            >
              <Icon
                name={ICON_BY_ID[item.id] || 'layers'}
                size={22}
                className="mobile-bottom-nav__icon"
              />
              <span className="mobile-bottom-nav__label">{t(item.labelKey)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
