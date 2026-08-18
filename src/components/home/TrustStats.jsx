import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Container from '../layout/Container.jsx';
import './TrustStats.css';

/**
 * <TrustStats>
 * Editorial stat strip — large display figures paired with concise labels.
 * Sits between major sections to give the page measured credibility.
 *
 * NOTE: The numbers below are intentionally demo content per the brief —
 * they communicate *scale* and *credibility* without fabricating verified
 * company facts. They will be replaced by the owner with confirmed values
 * before launch. Translation keys live in en.js/fr.js/ar.js.
 */
export default function TrustStats({ items = [] }) {
  const { t } = useLanguage();
  const data = items.length ? items : (t('home.stats.items') || []);
  const list = Array.isArray(data) ? data : [];

  if (!list.length) return null;

  return (
    <section className="trust-stats" aria-label={t('home.stats.eyebrow')}>
      <Container>
        <div className="trust-stats__head">
          <span className="edn">{t('home.stats.eyebrow')}</span>
          <p className="trust-stats__lede">{t('home.stats.lede')}</p>
        </div>
        <ul className="trust-stats__grid">
          {list.map((item, i) => (
            <li key={i} className="trust-stat">
              <span className="trust-stat__num">{item.value}</span>
              <span className="trust-stat__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

TrustStats.propTypes = {
  items: PropTypes.array,
};
