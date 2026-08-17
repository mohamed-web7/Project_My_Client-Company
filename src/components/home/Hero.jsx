import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import './Hero.css';

/**
 * <Hero>
 * Cinematic full-bleed hero. Editorial composition: section number + label
 * pinned to the top-left under the header, large display typography anchored
 * to the bottom-left, restrained orange single accent.
 *
 * TRUST-SIGNAL GUARDRAIL
 * No specific numbers, years, country counts, factory sizes, or capacities.
 * Anything that looks numeric in `metaItems` must be neutral structural text
 * (e.g., the section index, a category label).
 */
export default function Hero({ imageSrc, imageAlt = '', trustItems = [] }) {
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

      <Container className="hero__meta">
        <span className="hero__meta-num">00</span>
        <span className="hero__meta-label">{t('home.hero.sectionLabel')}</span>
      </Container>

      <Container className="hero__inner">
        <div className="hero__content">
          <span className="hero__meta-num" aria-hidden="true">00</span>
          <h1 className="hero__title" id="hero-title">{t('home.hero.title')}</h1>
          <p className="hero__lede">{t('home.hero.lede')}</p>
          <div className="hero__ctas">
            <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
              {t('home.hero.primaryCta')}
            </Button>
            <Button to="/products" variant="ghost-light" size="lg" iconRight="arrow">
              {t('home.hero.secondaryCta')}
            </Button>
          </div>
        </div>
      </Container>

      {trustItems.length > 0 && (
        <Container>
          <ul className="hero__trust" aria-label={t('home.hero.trustLabel')}>
            {trustItems.map((item, i) => (
              <li key={i} className="hero__trust-item">
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </Container>
      )}
    </section>
  );
}

Hero.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  imageAlt: PropTypes.string,
  trustItems: PropTypes.arrayOf(PropTypes.shape({
    icon: PropTypes.string,
    label: PropTypes.string.isRequired,
  })),
};
