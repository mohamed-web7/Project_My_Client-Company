import PropTypes from 'prop-types';

import Container from './Container.jsx';
import Reveal from '../ui/Reveal.jsx';
import './PageHero.css';

/**
 * <PageHero>
 * Internal page header used by every non-home page. Designed to vary per
 * route so no two internal pages share the identical hero treatment.
 *
 * Variants (driven by `tone`):
 *   - dark     Default. Navy band, brand-blue index. The structural hero.
 *   - light    Off-white surface, navy text, brand-blue accents.
 *   - image    Full-bleed background image with scrim, navy text overlay.
 *   - split    60/40 split with image panel + text panel (asymmetric).
 *   - minimal  No eyebrow/index, single headline. For detail pages.
 *
 * Sizes:
 *   - regular  Default vertical rhythm.
 *   - compact  ~30% shorter padding — for product detail and similar.
 *   - tall     Generous breathing room — for contact / quote.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  align = 'start',
  tone = 'dark',
  size = 'regular',
  imageSrc = '',
  imageAlt = '',
  sequence,
  meta = null,
  actions = null,
  className = '',
}) {
  const hasImage = Boolean(imageSrc);
  const showIndex = Boolean(sequence) && tone !== 'minimal';

  const cls = [
    'page-hero',
    `page-hero--${tone}`,
    `page-hero--${size}`,
    `page-hero--${align}`,
    hasImage ? 'page-hero--media' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={cls}>
      {hasImage && (
        <div className="page-hero__media" aria-hidden="true">
          <img src={imageSrc} alt={imageAlt} loading="eager" decoding="async" />
        </div>
      )}
      <Container>
        <Reveal className="page-hero__inner">
          {showIndex && (
            <div className="page-hero__index" aria-hidden="true">
              <span>{sequence}</span>
              <i />
            </div>
          )}
          <div className="page-hero__copy">
            {eyebrow && <div className="page-hero__eyebrow">{eyebrow}</div>}
            <h1 className="page-hero__title">{title}</h1>
            {lede && <p className="page-hero__lede">{lede}</p>}
            {meta && <div className="page-hero__meta">{meta}</div>}
            {actions && <div className="page-hero__actions">{actions}</div>}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

PageHero.propTypes = {
  eyebrow: PropTypes.node,
  title: PropTypes.node,
  lede: PropTypes.node,
  align: PropTypes.oneOf(['start', 'center']),
  tone: PropTypes.oneOf(['dark', 'light', 'image', 'split', 'minimal']),
  size: PropTypes.oneOf(['compact', 'regular', 'tall']),
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  sequence: PropTypes.string,
  meta: PropTypes.node,
  actions: PropTypes.node,
  className: PropTypes.string,
};
