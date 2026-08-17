import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Badge from '../ui/Badge.jsx';
import Icon from '../ui/Icon.jsx';
import ProductStatus from './ProductStatus.jsx';
import './ProductCard.css';

/**
 * <ProductCard>
 * Reusable product card. Linked to the detail page. Composes Image +
 * Status badge + name + short description.
 *
 * Variants:
 *  - 'standard' (default): image-first, used in grids.
 *  - 'compact':         horizontal, used in side rails and related rows.
 *  - 'featured':        larger card for "key product" sections.
 */
export default function ProductCard({
  product,
  variant = 'standard',
  className = '',
}) {
  const { t } = useLanguage();
  const href = `/products/${product.slug}`;

  return (
    <article className={`product-card product-card--${variant} ${className}`}>
      <Link to={href} className="product-card__media-link" aria-label={t(product.nameKey)}>
        <div className="product-card__media">
          <img
            src={product.mainImage}
            alt={t(product.mainImageAltKey)}
            loading="lazy"
            decoding="async"
          />
          <div className="product-card__badge-row">
            <ProductStatus status={product.status} />
          </div>
        </div>
      </Link>
      <div className="product-card__body">
        <h3 className="product-card__name">
          <Link to={href} className="product-card__name-link">{t(product.nameKey)}</Link>
        </h3>
        {variant !== 'compact' && (
          <p className="product-card__description">{t(product.shortDescriptionKey)}</p>
        )}
        {variant !== 'compact' && (
          <Link to={href} className="product-card__cta">
            <span>{t('common.viewSpecs')}</span>
            <Icon name="chevron" size={18} className="icon-chevron" />
          </Link>
        )}
      </div>
    </article>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    mainImage: PropTypes.string.isRequired,
    mainImageAltKey: PropTypes.string,
    nameKey: PropTypes.string.isRequired,
    shortDescriptionKey: PropTypes.string,
    status: PropTypes.string,
  }).isRequired,
  variant: PropTypes.oneOf(['standard', 'compact', 'featured']),
  className: PropTypes.string,
};
