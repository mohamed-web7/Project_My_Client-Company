import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import './ProductSpecs.css';

/**
 * <ProductSpecs>
 * Two-column specifications table. Label is hoisted to global `specs.*`
 * (one canonical translation), value is per-product.
 */
export default function ProductSpecs({ specifications }) {
  const { t } = useLanguage();
  if (!specifications || specifications.length === 0) return null;
  return (
    <section className="product-specs" aria-labelledby="specs-heading">
      <h3 className="product-specs__heading" id="specs-heading">
        {t('common.specifications')}
      </h3>
      <dl className="product-specs__list">
        {specifications.map((row, i) => (
          <div key={i} className="product-specs__row">
            <dt className="product-specs__label">{t(row.labelKey)}</dt>
            <dd className="product-specs__value">{t(row.valueKey)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

ProductSpecs.propTypes = {
  specifications: PropTypes.arrayOf(PropTypes.shape({
    labelKey: PropTypes.string.isRequired,
    valueKey: PropTypes.string.isRequired,
  })),
};
