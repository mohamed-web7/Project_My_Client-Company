import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import './Hero.css';

/**
 * <Hero>
 * The homepage opening. One job: in about two seconds a visitor must read
 * FEIYU INDUSTRIE = industrial rubber manufacturer, and see how to ask for a
 * quote (§15).
 *
 * Composition, top to bottom: eyebrow → headline → short lede → primary CTA →
 * secondary CTA → capability strip. Nothing else. The previous version opened
 * with a decorative "00 — Brand" label that communicated nothing; it is gone.
 *
 * Desktop  cinematic, copy anchored to the inline-start over the image.
 * Mobile   centred composition, capability strip removed, CTAs full-width
 *          inside the viewport (§18, §46). The strip is not rendered at all
 *          below 768px — it is not merely hidden — so it costs no layout.
 */
export default function Hero({ imageSrc, imageAlt = '', capabilities = [] }) {
  const { t } = useLanguage();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="hero__image"
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <Container className="hero__inner">
        <div className="hero__content">
          <span className="hero__eyebrow">{t('home.hero.eyebrow')}</span>

          <h1 className="hero__title" id="hero-title">
            {t('home.hero.title')}
          </h1>

          <p className="hero__lede">{t('home.hero.lede')}</p>

          <div className="hero__ctas btn-row">
            <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
              {t('home.hero.primaryCta')}
            </Button>
            <Button to="/products" variant="outline-light" size="lg" iconRight="arrow">
              {t('home.hero.secondaryCta')}
            </Button>
          </div>
        </div>
      </Container>

      {capabilities.length > 0 && (
        <div className="hero__strip">
          <Container>
            <ul className="hero__strip-list">
              {capabilities.map((item) => (
                <li key={item.label} className="hero__strip-item">
                  <Icon name={item.icon} size={19} className="hero__strip-icon" />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </section>
  );
}

Hero.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  imageAlt: PropTypes.string,
  /** Capability labels for the strip below the fold edge. Desktop/tablet only. */
  capabilities: PropTypes.arrayOf(
    PropTypes.shape({
      icon: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ),
};
