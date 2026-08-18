import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import './HomeCTABand.css';

export default function HomeCTABand() {
  const { t } = useLanguage();
  return (
    <section className="home-cta" aria-labelledby="home-cta-title">
      <Container className="home-cta__inner">
        <Reveal className="home-cta__head">
          <div className="home-cta__meta">
            <span className="home-cta__num">09</span>
            <span className="home-cta__sep" aria-hidden="true" />
            <span className="home-cta__tag">{t('home.cta.tag')}</span>
          </div>
          <h2 id="home-cta-title" className="home-cta__title">{t('home.cta.title')}</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="home-cta__body">{t('home.cta.body')}</p>
          <div className="home-cta__ctas">
            <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
              {t('home.cta.primary')}
            </Button>
            <Button to="/service-support" variant="ghost-light" size="lg" iconRight="arrow">
              {t('home.cta.secondary')}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
