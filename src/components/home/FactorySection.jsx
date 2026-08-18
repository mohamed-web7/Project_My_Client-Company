/**
 * <FactorySection>
 * Image-led storytelling — hero narrative + 3-image story strip.
 *
 * TRUST-SIGNAL GUARDRAIL
 * No specific numbers, years, factory sizes, or capacity statements.
 */
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import Reveal from '../ui/Reveal.jsx';
import Icon from '../ui/Icon.jsx';
import './FactorySection.css';

export default function FactorySection({ imageSrc, imageAlt = '' }) {
  const { t } = useLanguage();
  const cellA = t('home.factory.cellA') || 'assets/images/ai/rubber-rolls-production.png';
  const cellB = t('home.factory.cellB') || 'assets/images/ai/production-line-mats.png';
  const cellC = t('home.factory.cellC') || 'assets/images/ai/company-facility-exterior.png';

  return (
    <Section tone="surface" aria-labelledby="factory-heading">
      <Container>
        <div className="factory">
          <Reveal className="factory__intro">
            <div>
              <span className="edn">07 — Manufacturing</span>
              <h2 id="factory-heading" className="factory__title">{t('home.factory.title')}</h2>
            </div>
            <p className="factory__lede">{t('home.factory.body')}</p>
          </Reveal>

          <Reveal className="factory__strip">
            <figure className="factory__cell">
              <img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" />
              <figcaption className="factory__cell-label">{t('home.factory.labelA')}</figcaption>
            </figure>
            <figure className="factory__cell">
              <img src={cellA} alt="" loading="lazy" decoding="async" />
              <figcaption className="factory__cell-label">{t('home.factory.labelB')}</figcaption>
            </figure>
            <figure className="factory__cell">
              <img src={cellC} alt="" loading="lazy" decoding="async" />
              <figcaption className="factory__cell-label">{t('home.factory.labelC')}</figcaption>
            </figure>
          </Reveal>

          <div className="factory__action-row">
            <Link to="/about" className="factory__action">
              {t('home.factory.cta')}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

FactorySection.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  imageAlt: PropTypes.string,
};
