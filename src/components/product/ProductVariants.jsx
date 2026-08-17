import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import './ProductVariants.css';

/**
 * <ProductVariants>
 * Swatch picker with optional onChange to update the gallery main image.
 * Renders nothing when the product has no variants.
 */
export default function ProductVariants({ variants, selectedId, onChange }) {
  const { t } = useLanguage();
  if (!variants || variants.length === 0) return null;
  return (
    <div className="product-variants">
      <h3 className="product-variants__heading">{t('common.variants')}</h3>
      <ul className="product-variants__list" role="radiogroup" aria-label={t('common.variants')}>
        {variants.map((v) => {
          const active = v.id === selectedId;
          return (
            <li key={v.id} className="product-variants__item">
              <button
                type="button"
                role="radio"
                aria-checked={active}
                className={`product-variants__swatch ${active ? 'is-active' : ''}`}
                onClick={() => onChange?.(v.id)}
                title={t(v.nameKey)}
                aria-label={t(v.nameKey)}
              >
                <span
                  className="product-variants__chip"
                  style={{ background: v.swatch }}
                  aria-hidden="true"
                />
              </button>
              <span className="product-variants__name">{t(v.nameKey)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

ProductVariants.propTypes = {
  variants: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string.isRequired,
    nameKey: PropTypes.string.isRequired,
    swatch: PropTypes.string,
  })),
  selectedId: PropTypes.string,
  onChange: PropTypes.func,
};
