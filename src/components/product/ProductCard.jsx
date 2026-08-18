import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Icon from '../ui/Icon.jsx';
import ProductStatus from './ProductStatus.jsx';
import categoryLabels from '../../data/categoryLabels.js';
import './ProductCard.css';

/**
 * <ProductCard>
 * Editorial library entry — image-led, no bordered box, hairline bottom,
 * brand-blue micro-number + category tag above name.
 *
 * Variants:
 *  - 'standard' (default): 5:4 image, two-column grid line.
 *  - 'featured':           16:10 image, larger type for the catalog hero.
 *  - 'compact':            horizontal pair for related-products rail.
 */
export default function ProductCard({
  product,
  variant = 'standard',
  index = 0,
  className = '',
}) {
  const { t } = useLanguage();
  const href = `/products/${product.slug}`;
  const catLabel = categoryLabels[product.category]
    ? t(categoryLabels[product.category])
    : '';

  return (
    <Link to={href} className={`product-card product-card--${variant} ${className}`}>
      <div className="product-card__media-link">
        <div className="product-card__media">
          <img
            src={product.mainImage}
            alt={t(product.mainImageAltKey)}
            loading="lazy"
            decoding="async"
          />
          {product.status === 'coming-soon' && (
            <span className="product-card__badge">{t('common.comingSoon')}</span>
          )}
        </div>
      </div>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__num">{String(index + 1).padStart(2, '0')}</span>
          {catLabel && <span className="product-card__cat">{catLabel}</span>}
        </div>
        <h3 className="product-card__name">
          <span className="product-card__name-link">{t(product.nameKey)}</span>
        </h3>
        {variant !== 'compact' && (
          <p className="product-card__description">{t(product.shortDescriptionKey)}</p>
        )}
        {variant !== 'compact' && (
          <span className="product-card__cta">
            <span>{t('common.viewDetails')}</span>
            <Icon name="arrow" size={18} />
          </span>
        )}
        {variant === 'compact' && <ProductStatus status={product.status} />}
      </div>
    </Link>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    category: PropTypes.string,
    mainImage: PropTypes.string.isRequired,
    mainImageAltKey: PropTypes.string,
    nameKey: PropTypes.string.isRequired,
    shortDescriptionKey: PropTypes.string,
    status: PropTypes.string,
  }).isRequired,
  variant: PropTypes.oneOf(['standard', 'compact', 'featured']),
  index: PropTypes.number,
  className: PropTypes.string,
};
