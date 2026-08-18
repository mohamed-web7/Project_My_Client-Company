import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Icon from '../ui/Icon.jsx';
import './ProductGallery.css';

/**
 * <ProductGallery>
 * Main image + thumbnails strip. When a variant is active and the variant has
 * an `image`, it becomes the main image until the user scrolls back through
 * the gallery. The strip preserves a stable scroll position when switching
 * variants. Designed to remain keyboard-accessible (thumbnails are buttons).
 */
export default function ProductGallery({ mainImage, mainImageAlt, gallery = [], mainAltKey }) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const all = [{ src: mainImage, altKey: mainAltKey, alt: mainImageAlt }, ...gallery];

  useEffect(() => {
    setActiveIndex(0);
  }, [mainImage]);

  const active = all[activeIndex];
  const altFor = (item) =>
    item.altKey ? t(item.altKey) : item.alt || '';

  function prev() {
    setActiveIndex((i) => (i - 1 + all.length) % all.length);
  }
  function next() {
    setActiveIndex((i) => (i + 1) % all.length);
  }

  function onKey(e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  }

  return (
    <div className="product-gallery" onKeyDown={onKey}>
      <div className="product-gallery__main" aria-roledescription="image carousel">
        <img
          src={active.src}
          alt={altFor(active)}
          className="product-gallery__image"
          loading="eager"
          decoding="async"
        />
        {all.length > 1 && (
          <>
            <button
              type="button"
              className="product-gallery__nav product-gallery__nav--prev"
              onClick={prev}
              aria-label={t('a11y.previousImage')}
            >
              <Icon name="chevron-left" size={22} className="icon-dir" />
            </button>
            <button
              type="button"
              className="product-gallery__nav product-gallery__nav--next"
              onClick={next}
              aria-label={t('a11y.nextImage')}
            >
              <Icon name="chevron-right" size={22} className="icon-dir" />
            </button>
          </>
        )}
      </div>

      {all.length > 1 && (
        <ul className="product-gallery__thumbs">
          {all.map((item, i) => (
            <li key={`${item.src}-${i}`} className="product-gallery__thumb-wrap">
              <button
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-pressed={i === activeIndex}
                className={`product-gallery__thumb ${i === activeIndex ? 'is-active' : ''}`}
              >
                <img
                  src={item.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

ProductGallery.propTypes = {
  mainImage: PropTypes.string.isRequired,
  mainImageAlt: PropTypes.string,
  gallery: PropTypes.arrayOf(PropTypes.shape({
    src: PropTypes.string.isRequired,
    altKey: PropTypes.string,
    alt: PropTypes.string,
  })),
  mainAltKey: PropTypes.string,
};
