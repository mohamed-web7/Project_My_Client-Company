import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeading from '../layout/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import './QualitySection.css';

export default function QualitySection({ imageSrc, imageAlt = '' }) {
  const { t } = useLanguage();
  return (
    <Section tone="surface" size="lg" aria-labelledby="qc-heading">
      <Container>
        <div className="qc-band">
          <Reveal className="qc-band__media">
            <img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" />
          </Reveal>
          <Reveal className="qc-band__text" delay={120}>
            <SectionHeading
              as="div"
              eyebrow={t('home.quality.eyebrow')}
              title={t('home.quality.title')}
              lede={t('home.quality.body')}
            />
            <Button to="/quality-control" variant="outline" iconRight="arrow">
              {t('home.quality.cta')}
            </Button>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

QualitySection.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  imageAlt: PropTypes.string,
};
