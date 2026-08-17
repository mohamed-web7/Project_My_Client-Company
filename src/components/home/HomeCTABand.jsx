import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import './HomeCTABand.css';

export default function HomeCTABand() {
  const { t } = useLanguage();
  return (
    <Section tone="default" contained={false} className="home-cta">
      <Container>
        <Reveal className="home-cta__inner">
          <h2 className="home-cta__title">{t('home.cta.title')}</h2>
          <p className="home-cta__body">{t('home.cta.body')}</p>
          <div className="home-cta__ctas">
            <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
              {t('home.cta.primary')}
            </Button>
            <Button to="/contact" variant="ghost-light" size="lg" iconRight="arrow">
              {t('home.cta.secondary')}
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
