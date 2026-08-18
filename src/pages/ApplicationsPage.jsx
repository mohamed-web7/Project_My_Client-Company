/**
 * <ApplicationsPage>
 * Visual application journey — six environments, six distinct compositions.
 * Each application renders in one of six layout modes (left-image, right-image,
 * full-bleed, asymmetric, technical, card-grid) so the page reads as a series
 * of briefs, not a single repeated template (§33, §34, §35).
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

/**
 * Per-application imagery comes from the asset registry (see data/assets.js),
 * not from string literals — the pages must never reference a raw path.
 * Each application also picks its own composition mode below.
 */
const APP_OVERRIDE = {
  // industrial uses a different file from the lead product image
  industrial: 'soundProofRolls',
};

const APP_COMPOSITION = [
  // 1 — split with image left, dark scrim
  'split-left',
  // 2 — reverse split, image right, lighter scrim
  'split-right',
  // 3 — full-bleed with text overlay band
  'full-bleed',
  // 4 — asymmetric image grid with copy inset
  'asymmetric',
  // 5 — full-bleed with centered vertical text and technical strip
  'full-centered',
  // 6 — card-led grid with overlay
  'card',
];

const APP_PRODUCT_LINK = {
  gym: 'gym-rubber-floor-mat',
  playground: 'playground-rubber-floor-mat',
  sports: 'gym-rubber-floor-mat',
  industrial: 'puzzle-rubber-mat',
  acoustic: 'sound-proof-rubber-rolls',
  landscaping: 'artificial-turf-rubber-mat',
};

const APP_META = {
  // Compact "what this environment demands" rail.
  gym:        ['Impact & slip resistance', 'Acoustic performance', 'Heavy free-weight zones'],
  playground: ['Shock absorption', 'UV-stable EPDM', 'Drainage system'],
  sports:     ['Multi-sport resilience', 'Baffle integration', 'Indoor / outdoor'],
  industrial: ['Static load handling', 'Slip resistance', 'Tough chemical exposure'],
  acoustic:   ['Airborne + impact noise', 'Under finish compatibility', 'Renovation tolerance'],
  landscaping:['Drainage & UV', 'Turf backing', 'Track & infill ready'],
};

function appImage(app) {
  // Most applications use the data-defined image. Allow a single,
  // documented override per id — never a raw string path.
  if (APP_OVERRIDE[app.id]) {
    return null; // resolved in render via app.image
  }
  return app.image;
}

export default function ApplicationsPage() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        eyebrow={t('sections.app')}
        title={t('applications.pageTitle')}
        lede={t('applications.pageLede')}
        sequence="03"
        tone="minimal"
        size="compact"
      />

      <div className="applications-page">
        {applications.map((app, i) => {
          const composition = APP_COMPOSITION[i] || APP_COMPOSITION[0];
          const productSlug = APP_PRODUCT_LINK[app.id];
          const meta = APP_META[app.id] || [];
          const image = appImage(app) || app.image;

          return (
            <section
              key={app.id}
              id={`app-${app.id}`}
              className={`app-env app-env--${composition}`}
              aria-labelledby={`app-${app.id}-h`}
            >
              <figure className="app-env__media" aria-hidden="true">
                <img src={image} alt="" loading="lazy" decoding="async" />
              </figure>
              <Container className="app-env__container">
                <Reveal className="app-env__body">
                  <div className="app-env__rail">
                    <span className="app-env__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="app-env__tag">{t('home.applications.envTag')}</span>
                  </div>
                  <h2 className="app-env__title" id={`app-${app.id}-h`}>
                    {t(app.titleKey)}
                  </h2>
                  {app.summaryKey && (
                    <p className="app-env__summary">{t(app.summaryKey)}</p>
                  )}
                  <p className="app-env__text">{t(app.bodyKey || app.summaryKey)}</p>

                  {meta.length > 0 && (
                    <ul className="app-env__meta">
                      {meta.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  )}

                  <div className="app-env__ctas">
                    {productSlug && (
                      <Button
                        to={`/products/${productSlug}`}
                        variant="outline-light"
                        size="md"
                        iconRight="arrow"
                      >
                        {t('home.applications.exploreCta')}
                      </Button>
                    )}
                    <Link to="/contact" className="app-env__secondary">
                      {t('common.discussProject')}
                      <Icon name="arrow" size={16} className="icon-dir" />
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
              <p className="applications-cta__lead">{t('home.cta.body')}</p>
              <div className="applications-cta__ctas">
                <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                  {t('common.requestQuote')}
                </Button>
                <Button to="/products" variant="outline-light" size="lg" iconRight="arrow">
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
