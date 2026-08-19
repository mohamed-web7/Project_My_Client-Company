import { Link } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import Container from '../components/layout/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import applications from '../data/applications.js';
import { img } from '../data/assets.js';
import './ApplicationsPage.css';

const APP_DEMAND_TAGS = {
  gym: ['High-Impact Dissipation', 'Slip Resistance (R10)', 'Heavy Free-Weight Load'],
  playground: ['Critical Fall Height (HIC)', 'UV-Stable EPDM', 'Rapid Water Drainage'],
  sports: ['Consistent Ball Rebound', 'Multi-Sport Elasticity', 'Abrasion Resistance'],
  industrial: ['Static Load Handling', 'Forklift & Pallet Transit', 'Chemical & Oil Tolerance'],
  acoustic: ['Impact Sound Decoupling', 'Sub-Floor Underlay', 'Vibration Damping'],
  landscaping: ['All-Weather Stability', 'Turf Infill & Backing', 'Eco-Friendly Recycled Base'],
};

export default function ApplicationsPage() {
  const { t } = useLanguage();

  return (
    <div className="apps-page">
      {/* -------------------------------------------------- Hero Section --- */}
      <header className="apps-hero">
        <div className="apps-hero__media" aria-hidden="true">
          <img src={img.gymShowroom} alt="" loading="eager" decoding="async" />
        </div>
        <div className="apps-hero__scrim" aria-hidden="true" />
        <Container>
          <Reveal className="apps-hero__content">
            <span className="apps-hero__eyebrow edn">03 — {t('sections.app')}</span>
            <h1 className="apps-hero__title">{t('applications.pageTitle')}</h1>
            <p className="apps-hero__lede">{t('applications.pageLede')}</p>
            <nav className="apps-hero__nav" aria-label={t('sections.app')}>
              {applications.map((app) => (
                <a key={app.id} href={`#app-${app.id}`} className="apps-hero__chip">
                  <span>{t(app.titleKey)}</span>
                </a>
              ))}
            </nav>
          </Reveal>
        </Container>
      </header>

      {/* ---------------------------------------------- Overview Section --- */}
      <section className="apps-overview" aria-labelledby="apps-overview-title">
        <Container>
          <Reveal className="apps-overview__inner">
            <div className="apps-overview__header">
              <span className="apps-overview__eyebrow edn">ENGINEERED PERFORMANCE</span>
              <h2 id="apps-overview-title" className="apps-overview__title">
                {t('home.credibility.title')}
              </h2>
              <p className="apps-overview__lead">
                {t('home.credibility.lede')}
              </p>
            </div>

            <div className="apps-overview__pillars">
              <div className="apps-pillar-card">
                <div className="apps-pillar-card__icon-wrap">
                  <Icon name="shield" size={24} className="apps-pillar-card__icon" />
                </div>
                <h3 className="apps-pillar-card__title">Impact & Kinetic Absorption</h3>
                <p className="apps-pillar-card__text">
                  High-density vulcanized matrices absorb kinetic energy from dropped weights, athlete impacts, and heavy equipment.
                </p>
              </div>

              <div className="apps-pillar-card">
                <div className="apps-pillar-card__icon-wrap">
                  <Icon name="layers" size={24} className="apps-pillar-card__icon" />
                </div>
                <h3 className="apps-pillar-card__title">Acoustic & Vibration Damping</h3>
                <p className="apps-pillar-card__text">
                  Sub-floor decoupling and acoustic elasticity reduce airborne resonance and structural vibration transmission.
                </p>
              </div>

              <div className="apps-pillar-card">
                <div className="apps-pillar-card__icon-wrap">
                  <Icon name="factory" size={24} className="apps-pillar-card__icon" />
                </div>
                <h3 className="apps-pillar-card__title">All-Weather & Heavy Transit</h3>
                <p className="apps-pillar-card__text">
                  UV-stabilized EPDM polymers and closed-cell compounds withstand intense outdoor weathering, moisture, and forklift loads.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ----------------------------------------- Categories Card Grid --- */}
      <section className="apps-grid-section" aria-labelledby="apps-grid-title">
        <Container>
          <div className="apps-grid-section__header">
            <div>
              <span className="edn">APPLICATION ENVIRONMENTS</span>
              <h2 id="apps-grid-title" className="apps-grid-section__title">
                {t('home.applications.title')}
              </h2>
            </div>
            <p className="apps-grid-section__lede">
              {t('home.applications.lede')}
            </p>
          </div>

          <div className="apps-grid">
            {applications.map((app, index) => {
              const tags = APP_DEMAND_TAGS[app.id] || [];
              const productSlug = app.lead || app.productSlugs?.[0];

              return (
                <article key={app.id} id={`app-${app.id}`} className="apps-card">
                  <div className="apps-card__media">
                    <img
                      src={app.image}
                      alt={t(app.titleKey)}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="apps-card__badge">
                      <span className="apps-card__num">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                  </div>

                  <div className="apps-card__body">
                    <div className="apps-card__meta">
                      <Icon name={app.icon || 'layers'} size={18} className="apps-card__icon" />
                      <span className="apps-card__tag">{t('home.applications.envTag')}</span>
                    </div>

                    <h3 className="apps-card__title">{t(app.titleKey)}</h3>
                    <p className="apps-card__summary">{t(app.summaryKey)}</p>

                    {tags.length > 0 && (
                      <ul className="apps-card__demands" aria-label="Key Demands">
                        {tags.map((tag) => (
                          <li key={tag} className="apps-card__demand-chip">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="apps-card__footer">
                      {productSlug ? (
                        <Button
                          to={`/products/${productSlug}`}
                          variant="outline"
                          size="sm"
                          iconRight="arrow"
                        >
                          {t('home.applications.exploreCta')}
                        </Button>
                      ) : (
                        <Button
                          to="/products"
                          variant="outline"
                          size="sm"
                          iconRight="arrow"
                        >
                          {t('home.applications.exploreCta')}
                        </Button>
                      )}
                      <Link to="/contact" className="apps-card__contact-link">
                        {t('common.discussProject')}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* --------------------------------- Technical Connection Split --- */}
      <section className="apps-connection" aria-labelledby="apps-connection-title">
        <Container>
          <div className="apps-connection__grid">
            <div className="apps-connection__media-wrap">
              <figure className="apps-connection__figure">
                <img
                  src={img.productionLine}
                  alt="FEIYU Manufacturing & Formulation Line"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="apps-connection__caption">
                  <span>Vulcanization & Compound Formulation Facility</span>
                </figcaption>
              </figure>
            </div>

            <div className="apps-connection__content">
              <span className="edn">PRECISION SPECIFICATION MATCHING</span>
              <h2 id="apps-connection-title" className="apps-connection__title">
                Matching Physical Properties to Operational Demands
              </h2>
              <p className="apps-connection__text">
                Every flooring environment presents a distinct stress profile. FEIYU calibrates elastomer density, tensile elasticity, and surface micro-textures to satisfy precise architectural and safety parameters.
              </p>

              <div className="apps-specs-list">
                <div className="apps-spec-item">
                  <span className="apps-spec-item__label">Density & Hardness</span>
                  <span className="apps-spec-item__value">45 – 80 Shore A · 650 – 1100 kg/m³</span>
                </div>
                <div className="apps-spec-item">
                  <span className="apps-spec-item__label">Tensile & Elongation</span>
                  <span className="apps-spec-item__value">≥ 2.5 MPa · ASTM D412 Compliant</span>
                </div>
                <div className="apps-spec-item">
                  <span className="apps-spec-item__label">Slip Rating</span>
                  <span className="apps-spec-item__value">DIN 51130 R10 / R11 Wet & Dry</span>
                </div>
                <div className="apps-spec-item">
                  <span className="apps-spec-item__label">Fire & Acoustic Standards</span>
                  <span className="apps-spec-item__value">Class B1 / B2 · ASTM E2179 (ΔIIC ≥ 20 dB)</span>
                </div>
              </div>

              <div className="apps-connection__action">
                <Button to="/products" variant="secondary" size="md" iconRight="arrow">
                  {t('common.exploreProducts')}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------- Corporate CTA --- */}
      <section className="apps-cta" aria-labelledby="apps-cta-title">
        <Container>
          <Reveal className="apps-cta__inner">
            <span className="apps-cta__eyebrow edn">— {t('applications.cta.eyebrow') || 'Engineering Support'}</span>
            <h2 id="apps-cta-title" className="apps-cta__title">
              {t('applications.cta.title')}
            </h2>
            <p className="apps-cta__lead">
              {t('applications.cta.body')}
            </p>
            <div className="apps-cta__actions">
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
  );
}
