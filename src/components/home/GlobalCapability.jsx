/**
 * TRUST-SIGNAL GUARDRAIL — see ManufacturingCredibility.jsx for the full
 * rule set. No numbers, years, country counts, certifications, or
 * capacity statements without explicit user approval.
 */
import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeading from '../layout/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import './GlobalCapability.css';

export default function GlobalCapability({ items }) {
  const { t } = useLanguage();
  return (
    <Section tone="surface" size="lg" aria-labelledby="global-heading">
      <Container>
        <div className="global-band">
          <Reveal className="global-band__text" delay={80}>
            <SectionHeading
              as="div"
              eyebrow={t('home.global.eyebrow')}
              title={t('home.global.title')}
              lede={t('home.global.body')}
            />
            <ul className="global-list">
              {items.map((it, i) => (
                <li key={i} className="global-list__item">
                  <h4 className="global-list__title">{it.title}</h4>
                  <p className="global-list__body">{it.body}</p>
                </li>
              ))}
            </ul>
            <Button to="/contact" variant="primary" iconRight="arrow">
              {t('home.global.cta')}
            </Button>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

GlobalCapability.propTypes = { items: PropTypes.array.isRequired };
