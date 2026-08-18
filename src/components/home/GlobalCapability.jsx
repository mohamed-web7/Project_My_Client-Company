/**
 * <GlobalCapability>
 * B2B partner typology — 4-up row with bordered dividers (no card boxes).
 * Sticky-left intro narrows on mobile; right side becomes a flat 2x2 grid.
 *
 * TRUST-SIGNAL GUARDRAIL
 * No numbers, years, country counts, certifications, or capacity claims.
 */
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import Reveal from '../ui/Reveal.jsx';
import Icon from '../ui/Icon.jsx';
import './GlobalCapability.css';

export default function GlobalCapability({ items }) {
  const { t } = useLanguage();
  return (
    <Section tone="light" aria-labelledby="global-heading">
      <Container>
        <div className="global">
          <Reveal className="global__intro">
            <span className="edn">08 — Capability</span>
            <h2 id="global-heading" className="global__title">{t('home.global.title')}</h2>
            <p className="global__lede">{t('home.global.body')}</p>
            <Link to="/contact" className="global__cta">
              {t('home.global.cta')}
              <Icon name="arrow" size={18} />
            </Link>
          </Reveal>

          <ul className="global__list">
            {items.map((it, i) => (
              <Reveal key={i} as="li" className="global__item" delay={i * 60}>
                <span className="global__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="global__name">{it.title}</h3>
                <p className="global__body">{it.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}

GlobalCapability.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
  })),
};
