import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Icon from '../ui/Icon.jsx';
import './Breadcrumb.css';

/**
 * <Breadcrumb>
 * Compact trail that orients the visitor without spending vertical space.
 *
 * Direction-safe by construction: the separator carries `icon-dir` so it
 * mirrors in Arabic, and the list is laid out with logical properties, so the
 * trail reads right-to-left with no physical overrides.
 *
 * @param {{items: Array<{label: string, to?: string}>}} props
 *        The last item is rendered as the current page and is never a link.
 */
export default function Breadcrumb({ items = [], tone = 'light', className = '' }) {
  const { t } = useLanguage();
  if (!items.length) return null;

  return (
    <nav
      className={`breadcrumb breadcrumb--${tone} ${className}`}
      aria-label={t('a11y.breadcrumb')}
    >
      <ol className="breadcrumb__list">
        <li className="breadcrumb__item">
          <Link to="/" className="breadcrumb__link">
            {t('nav.home')}
          </Link>
          <Icon name="chevron" size={13} className="breadcrumb__sep icon-dir" />
        </li>

        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="breadcrumb__item">
              {isLast || !item.to ? (
                <span className="breadcrumb__current" aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              ) : (
                <>
                  <Link to={item.to} className="breadcrumb__link">
                    {item.label}
                  </Link>
                  <Icon name="chevron" size={13} className="breadcrumb__sep icon-dir" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      to: PropTypes.string,
    }),
  ),
  tone: PropTypes.oneOf(['light', 'dark']),
  className: PropTypes.string,
};
