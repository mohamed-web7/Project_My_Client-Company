import PropTypes from 'prop-types';
import { useState } from 'react';

/**
 * <Image>
 * Wrapper around <img> that handles:
 * - default aspect-ratio container (prevents CLS)
 * - loading="lazy" by default, with override for above-the-fold images
 * - decoding="async"
 * - graceful fallback UI on error
 *
 * All assets are in /assets/images/... and resolved by Vite. We use the
 * plain <img> element (no need for vite-imagetools here) to keep the
 * dependency footprint minimal.
 */
export default function Image({
  src,
  alt,
  className = '',
  ratio = '4 / 3',
  eager = false,
  cover = true,
  onClick,
  ...rest
}) {
  const [errored, setErrored] = useState(false);

  return (
    <div className={`ui-image ${className}`} style={{ aspectRatio: ratio }} onClick={onClick}>
      {errored ? (
        <div className="ui-image__fallback" aria-label={alt}>
          <span className="ui-image__fallback-text" aria-hidden="true">—</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`ui-image__img ${cover ? 'is-cover' : ''}`}
          onError={() => setErrored(true)}
          {...rest}
        />
      )}
    </div>
  );
}

Image.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string.isRequired,
  className: PropTypes.string,
  /** CSS aspect-ratio string, e.g. '4 / 3', '16 / 9', '1 / 1'. */
  ratio: PropTypes.string,
  /** Set true for above-the-fold images to disable lazy loading. */
  eager: PropTypes.bool,
  /** Set false to render the image at its natural aspect (no object-fit: cover). */
  cover: PropTypes.bool,
  onClick: PropTypes.func,
};
