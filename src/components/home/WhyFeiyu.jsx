/**
 * <WhyFeiyu>
 * Editorial four-column capability row. Hairline dividers — no cards.
 * Brand-blue numbered eyebrows. First-letter brand-blue emphasis on titles.
 *
 * TRUST-SIGNAL GUARDRAIL
 * Do not add specific numbers, years, country counts, factory sizes,
 * production capacities, customer names, or certification names here
 * without explicit user approval.
 */
import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeader from '../editorial/SectionHeader.jsx';
import Reveal from '../ui/Reveal.jsx';
import './WhyFeiyu.css';

const ITEM_ICONS = ['shield', 'wrench', 'search', 'phone'];

export default function WhyFeiyu({ items }) {
  const { t } = useLanguage();
  return (
    <Section tone="surface" aria-labelledby="why-heading">
      <Container>
        <SectionHeader
          number="05"
          eyebrow={t('home.why.eyebrow')}
          title={t('home.why.title')}
          align="start"
          tone="dark"
        />
        <div className="why-row">
          {items.map((it, i) => (
            <Reveal key={i} className="why-cell" delay={i * 60}>
              <span className="why-cell__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="why-cell__title">{it.title}</h3>
              <p className="why-cell__body">{it.body}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

WhyFeiyu.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string.isRequired,
    body: PropTypes.string.isRequired,
  })),
};
