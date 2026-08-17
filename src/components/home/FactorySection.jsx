import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeading from '../layout/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import './FactorySection.css';

export default function FactorySection({ imageSrc, imageAlt = '' }) {
  const { t } = useLanguage();
  return (
    <Section tone="default" size="lg" aria-labelledby="factory-heading">
      <Container>
        <Reveal className="factory-band">
          <div className="factory-band__header">
            <SectionHeading
              as="div"
              eyebrow={t('home.factory.eyebrow')}
              title={t('home.factory.title')}
              lede={t('home.factory.body')}
              align="center"
            />
          </div>
          <div className="factory-band__gallery">
            <div className="factory-band__hero">
              <img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" />
            </div>
            <Button to="/about" variant="outline" iconRight="arrow" className="factory-band__btn">
              {t('common.learnMore')}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

FactorySection.propTypes = {
  imageSrc: PropTypes.string.isRequired,
  imageAlt: PropTypes.string,
};
