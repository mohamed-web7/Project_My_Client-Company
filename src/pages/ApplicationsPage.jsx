/**
 * <ApplicationsPage>
 * Editorial treatment — each application is its own near-viewport section
 * with full-bleed image, large headline, body and alternating composition.
 */
import { Link } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Container from '../components/layout/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import applications from '../data/applications.js';
import './ApplicationsPage.css';

const APP_IMAGE = {
  gym: 'assets/images/Origin/gym-showroom.webp',
  playground: 'assets/images/Origin/playground-rubber-mat.png',
  sports: 'assets/images/ai/industrial-gym-floor.png',
  industrial: 'assets/images/ai/warehouse-rubber-products.png',
  acoustic: 'assets/images/ai/production-line-mats.png',
  landscaping: 'assets/images/ai/rubber-rolls-production.png',
};

const APP_PRODUCT_LINK = {
  gym: 'gym-rubber-floor-mat',
  playground: 'playground-rubber-floor-mat',
  sports: 'gym-rubber-floor-mat',
  industrial: 'puzzle-rubber-mat',
  acoustic: 'sound-proof-rubber-rolls',
  landscaping: 'artificial-turf-rubber-mat',
};

export default function ApplicationsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t('sections.app')}
        title={t('applications.pageTitle')}
        lede={t('applications.pageLede')}
        sequence="03"
        tone="dark"
        size="tall"
        imageSrc={APP_IMAGE.sports}
        imageAlt={t('applications.pageTitle')}
      />

      <div className="applications-page">
        {applications.map((app, i) => {
          const flip = i % 2 === 1;
          const image = APP_IMAGE[app.id] || APP_IMAGE.industrial;
          const productSlug = APP_PRODUCT_LINK[app.id];
          return (
            <section
              key={app.id}
              className={`app-env ${flip ? 'app-env--flip' : ''}`}
              aria-labelledby={`app-${app.id}`}
            >
              <figure className="app-env__media">
                <img src={image} alt="" loading="lazy" decoding="async" />
              </figure>
              <Container className="app-env__container">
                <Reveal className="app-env__body">
                  <span className="app-env__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="app-env__tag">{t('home.applications.envTag')}</span>
                  <h2 className="app-env__title" id={`app-${app.id}`}>
                    {t(app.titleKey)}
                  </h2>
                  <p className="app-env__text">{t(app.bodyKey || app.summaryKey)}</p>
                  <div className="app-env__ctas">
                    {productSlug && (
                      <Button
                        to={`/products/${productSlug}`}
                        variant="outline"
                        iconRight="arrow"
                      >
                        {t('home.applications.exploreCta')}
                      </Button>
                    )}
                    <Link to="/contact" className="app-env__secondary">
                      {t('common.discussProject')}
                      <Icon name="arrow" size={16} />
                    </Link>
                  </div>
                </Reveal>
              </Container>
            </section>
          );
        })}

        <section className="applications-cta" aria-label={t('home.cta.title')}>
          <Container className="applications-cta__inner">
            <Reveal>
              <span className="edn">— End / Next</span>
              <h2 className="applications-cta__title">{t('home.cta.title')}</h2>
              <div className="applications-cta__ctas">
                <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                  {t('common.requestQuote')}
                </Button>
                <Button to="/products" variant="outline" size="lg" iconRight="arrow">
                  {t('common.exploreProducts')}
                </Button>
              </div>
            </Reveal>
          </Container>
        </section>
      </div>
    </>
  );
}
