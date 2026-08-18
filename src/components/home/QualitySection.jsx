/**
 * <QualitySection>
 * Dark technical band: navy band, oversized image right, label & headline
 * left, horizontal 4-step QC stepper.
 *
 * TRUST-SIGNAL GUARDRAIL
 * No specific certifications or numeric test counts/limits without
 * explicit user approval.
 */
import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import Icon from '../ui/Icon.jsx';
import './QualitySection.css';

export default function QualitySection({ imageSrc, imageAlt = '' }) {
  const { t } = useLanguage();

  // 4-step process drawn from translations. Defaults stay neutral.
  const steps = (typeof t === 'function' ? null : null);
  const stepKeys = ['a', 'b', 'c', 'd'];
  const labels = stepKeys.map((k) => t(`home.quality.steps.${k}.label`));
  const bodies = stepKeys.map((k) => t(`home.quality.steps.${k}.body`));

  return (
    <section className="qc-band" aria-labelledby="qc-heading">
      <Container className="qc-band__inner">
        <Reveal className="qc-band__text">
          <div className="qc-band__meta">
            <span className="qc-band__num">06</span>
            <span className="qc-band__sep" aria-hidden="true" />
            <span className="qc-band__tag">{t('home.quality.eyebrow')}</span>
          </div>
          <h2 id="qc-heading" className="qc-band__title">{t('home.quality.title')}</h2>
          <p className="qc-band__lede">{t('home.quality.body')}</p>

          <ol className="qc-steps">
            {labels.map((lbl, i) => (
              <li key={i} className="qc-step">
                <span className="qc-step__num">{String(i + 1).padStart(2, '0')}</span>
                <div className="qc-step__body">
                  <h3 className="qc-step__label">{lbl}</h3>
                  <p className="qc-step__copy">{bodies[i]}</p>
                </div>
              </li>
            ))}
          </ol>

          <Button to="/quality-control" variant="outline-light" iconRight="arrow">
            {t('home.quality.cta')}
          </Button>
        </Reveal>

        <Reveal className="qc-band__media" delay={120}>
          <img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" />
          <div className="qc-band__badge" aria-hidden="true">
            <Icon name="shield" size={18} />
            <span>{t('home.quality.badge')}</span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

QualitySection.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  imageAlt: PropTypes.string,
};
