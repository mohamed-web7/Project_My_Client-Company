/**
 * <ManufacturingCredibility>
 * Editorial split — large image left, numbered list (01-02-03) right.
 * Hairline dividers between items, no card box, restrained brand-blue accent.
 *
 * TRUST-SIGNAL GUARDRAIL
 * Do not add specific numbers, years, country counts, factory sizes,
 * production capacities, customer names, or certification names here
 * without explicit user approval.
 *
 * BANNED until user-supplied:
 *   - "X years of experience"
 *   - "X+ countries"
 *   - "X,000 m² factory"
 *   - "ISO 9001 / 14001 / CE / REACH / RoHS / EN 1177" (without proof)
 *   - Any numeric metric without a user-confirmed source
 */
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeader from '../editorial/SectionHeader.jsx';
import Icon from '../ui/Icon.jsx';
import Reveal from '../ui/Reveal.jsx';
import './ManufacturingCredibility.css';

export default function ManufacturingCredibility({ pillars }) {
  const { t } = useLanguage();
  const image = t('home.credibility.imageSrc') || 'assets/images/ai/factory-floor-installation.webp';
  const captionTitle = t('home.credibility.captionTitle');
  const captionBody = t('home.credibility.captionBody');

  return (
    <Section tone="light" aria-labelledby="cred-heading">
      <Container>
        <div className="cred">
          <Reveal className="cred__media">
            <img src={image} alt="" loading="lazy" decoding="async" />
            <figcaption className="cred__media-caption">
              <strong>{captionTitle}</strong>
              <span>{captionBody}</span>
            </figcaption>
          </Reveal>

          <div className="cred__content">
            <SectionHeader
              number="01"
              eyebrow={t('home.credibility.eyebrow')}
              title={t('home.credibility.title')}
              lede={t('home.credibility.lede')}
              tone="dark"
            />
            <ol className="cred__list">
              {pillars.map((p, i) => (
                <li key={i} className="cred__item">
                  <span className="cred__item-num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="cred__item-body">
                    <h3 className="cred__item-title">{p.title}</h3>
                    <p className="cred__item-text">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link to="/service-support" className="cred__action">
              {t('home.credibility.action')}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

ManufacturingCredibility.propTypes = {
  pillars: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
  })),
};
