import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Container from '../layout/Container.jsx';
import './TrustStats.css';

/**
 * <TrustStats>
 * Horizontal credibility band — large figures against concise labels.
 *
 * CONTENT POLICY (§5): the values rendered here are the demonstration trust
 * signals already supplied with the project (ISO 9001, OEM / ODM, Export-ready,
 * B2B-only). They are kept deliberately — they show the owner how the finished
 * site presents credibility once real figures are provided. Nothing is invented
 * here, and nothing is removed for being placeholder content. The lede says
 * plainly that concrete figures are available on request.
 */
export default function TrustStats({ items }) {
  const { t, tn } = useLanguage();
  const list = items?.length ? items : tn('home.stats.items') || [];

  if (!Array.isArray(list) || list.length === 0) return null;

  return (
    <section className="trust-band" aria-labelledby="trust-band-title">
      <Container>
        <div className="trust-band__head">
          <h2 className="trust-band__title" id="trust-band-title">
            {t('home.stats.title')}
          </h2>
          <p className="trust-band__lede">{t('home.stats.lede')}</p>
        </div>

        <ul className="trust-band__grid">
          {list.map((item) => (
            <li key={item.value} className="trust-band__item">
              <span className="trust-band__value">{item.value}</span>
              <span className="trust-band__label">{item.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

TrustStats.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
    }),
  ),
};
