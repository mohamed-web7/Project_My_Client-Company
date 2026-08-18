import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import useMediaQuery from '../hooks/useMediaQuery.js';
import Hero from '../components/home/Hero.jsx';
import Container from '../components/layout/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import TrustStats from '../components/home/TrustStats.jsx';
import applications from '../data/applications.js';
import { getFeaturedProducts } from '../data/products.js';
import { img } from '../data/assets.js';
import './HomePage.css';

/**
 * <HomePage>
 * The visual story (§19). Nine movements, each with a deliberately different
 * composition so the page never falls into label → heading → three cards:
 *
 *   01 Hero                 full-bleed cinematic
 *   02 Manufacturing        asymmetric split + ruled pillar row
 *   03 Trust                horizontal figure band
 *   04 Product library      lead card + grid, generous gaps
 *   05 Applications         image-led mosaic, overlay navigation
 *   06 Quality              dark technical band
 *   07 Facility             full-bleed image with inset panel
 *   08 Partnership          portrait image + definition list
 *   09 Conversion           navy conversion block
 */
export default function HomePage() {
  const { t, tn } = useLanguage();
  const isMobile = useMediaQuery('(max-width: 767.98px)');

  const pillars = tn('home.credibility.pillars') || [];
  const partnerItems = tn('home.global.items') || [];
  const qualityChecks = tn('home.quality.checks') || [];

  const featured = getFeaturedProducts(4);
  const [lead, ...rest] = featured;

  return (
    <>
      {/* ── 01 ─────────────────────────────────────────────── */}
      <Hero
        imageSrc={img.heroProduction}
        imageAlt=""
        /* The capability strip is not rendered on phones at all — passing an
           empty list keeps it out of the DOM rather than hiding it in CSS. */
        capabilities={
          isMobile
            ? []
            : [
                { icon: 'factory', label: t('home.hero.trust1') },
                { icon: 'layers', label: t('home.hero.trust2') },
                { icon: 'truck', label: t('home.hero.trust3') },
              ]
        }
      />

      {/* ── 02 · Manufacturing credibility ─────────────────── */}
      <section className="hm-manufacturing" aria-labelledby="hm-mfg-title">
        <Container>
          <div className="hm-manufacturing__split">
            <Reveal className="hm-manufacturing__copy">
              <span className="edn">01 / {t('home.sections.manufacturing')}</span>
              <h2 id="hm-mfg-title">{t('home.credibility.title')}</h2>
              <p>{t('home.credibility.lede')}</p>
              <Button to="/about" variant="outline" iconRight="arrow">
                {t('home.credibility.action')}
              </Button>
            </Reveal>

            <Reveal className="hm-manufacturing__figure" delay={90}>
              <img src={img.productionLine} alt="" loading="lazy" decoding="async" />
              <figcaption className="hm-manufacturing__caption">
                <span className="hm-manufacturing__caption-label">
                  {t('home.credibility.captionTitle')}
                </span>
                <span className="hm-manufacturing__caption-text">
                  {t('home.credibility.captionBody')}
                </span>
              </figcaption>
            </Reveal>
          </div>

          <ol className="hm-pillars">
            {pillars.map((item, i) => (
              <li key={item.title} className="hm-pillar">
                <span className="hm-pillar__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="hm-pillar__title">{item.title}</h3>
                <p className="hm-pillar__body">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── 03 · Trust signals ─────────────────────────────── */}
      <TrustStats />

      {/* ── 04 · Product library ───────────────────────────── */}
      <section className="hm-library" aria-labelledby="hm-library-title">
        <Container>
          <header className="hm-library__head">
            <Reveal>
              <span className="edn">02 / {t('home.sections.library')}</span>
              <h2 id="hm-library-title">{t('home.categories.title')}</h2>
            </Reveal>
            <Reveal className="hm-library__head-aside" delay={70}>
              <p>{t('home.categories.lede')}</p>
              <Link className="text-link" to="/products">
                {t('home.categories.cta')}
                <Icon name="arrow" size={17} className="icon-dir" />
              </Link>
            </Reveal>
          </header>

          <div className="hm-library__grid">
            {lead && (
              <Reveal className="hm-library__lead">
                <ProductTile product={lead} index={0} featured />
              </Reveal>
            )}
            <ul className="hm-library__rest">
              {rest.map((product, i) => (
                <Reveal as="li" key={product.slug} delay={(i + 1) * 60}>
                  <ProductTile product={product} index={i + 1} />
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ── 05 · Applications ──────────────────────────────── */}
      <section className="hm-applications" aria-labelledby="hm-apps-title">
        <Container>
          <header className="hm-applications__head">
            <Reveal>
              <span className="edn">03 / {t('home.sections.applications')}</span>
              <h2 id="hm-apps-title">{t('home.applications.title')}</h2>
            </Reveal>
            <Reveal delay={70}>
              <p>{t('home.applications.lede')}</p>
            </Reveal>
          </header>

          <ul className="hm-mosaic">
            {applications.map((app, i) => (
              <li key={app.id} className={`hm-mosaic__cell hm-mosaic__cell--${i + 1}`}>
                <Link to={`/applications#app-${app.id}`} className="hm-mosaic__link">
                  <img src={app.image} alt="" loading="lazy" decoding="async" />
                  <span className="hm-mosaic__body">
                    <span className="hm-mosaic__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="hm-mosaic__title">{t(app.titleKey)}</span>
                  </span>
                  <Icon name="arrow" size={18} className="hm-mosaic__arrow icon-dir" />
                </Link>
              </li>
            ))}
          </ul>

          <Link className="text-link hm-applications__more" to="/applications">
            {t('home.applications.cta')}
            <Icon name="arrow" size={17} className="icon-dir" />
          </Link>
        </Container>
      </section>

      {/* ── 06 · Quality as a system ───────────────────────── */}
      <section className="hm-quality" aria-labelledby="hm-quality-title">
        <Container>
          <div className="hm-quality__split">
            <Reveal className="hm-quality__copy">
              <span className="edn edn--on-dark">04 / {t('home.sections.quality')}</span>
              <h2 id="hm-quality-title">{t('home.quality.title')}</h2>
              <p>{t('home.quality.body')}</p>
              <ul className="hm-quality__checks">
                {qualityChecks.map((label) => (
                  <li key={label}>
                    <Icon name="check" size={17} />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
              <Button to="/quality-control" variant="outline-light" iconRight="arrow">
                {t('home.quality.cta')}
              </Button>
            </Reveal>

            <Reveal className="hm-quality__figure" delay={90}>
              <img src={img.qualityLab} alt="" loading="lazy" decoding="async" />
              <div className="hm-quality__note">
                <Icon name="gauge" size={20} />
                <span>{t('home.quality.badge')}</span>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── 07 · Inside the facility ───────────────────────── */}
      <section className="hm-facility" aria-labelledby="hm-facility-title">
        <div className="hm-facility__media">
          <img src={img.companyAerial} alt="" loading="lazy" decoding="async" />
        </div>
        <Container>
          <Reveal className="hm-facility__panel">
            <span className="edn">05 / {t('home.sections.facility')}</span>
            <h2 id="hm-facility-title">{t('home.factory.title')}</h2>
            <p>{t('home.factory.body')}</p>
            <Link className="text-link" to="/about">
              {t('home.factory.cta')}
              <Icon name="arrow" size={17} className="icon-dir" />
            </Link>
          </Reveal>
        </Container>
      </section>

      {/* ── 08 · International B2B partnership ─────────────── */}
      <section className="hm-partnership" aria-labelledby="hm-partner-title">
        <Container>
          <div className="hm-partnership__split">
            <Reveal className="hm-partnership__figure">
              <img src={img.warehouse} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="hm-partnership__copy" delay={90}>
              <span className="edn">06 / {t('home.sections.partnership')}</span>
              <h2 id="hm-partner-title">{t('home.global.title')}</h2>
              <p>{t('home.global.body')}</p>
              <dl className="hm-partnership__list">
                {partnerItems.map((item) => (
                  <div key={item.title} className="hm-partnership__row">
                    <dt>{item.title}</dt>
                    <dd>{item.body}</dd>
                  </div>
                ))}
              </dl>
              <Button to="/contact" variant="outline" iconRight="arrow">
                {t('home.global.cta')}
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── 09 · Conversion ────────────────────────────────── */}
      <section className="hm-conversion" aria-labelledby="hm-cta-title">
        <Container>
          <div className="hm-conversion__inner">
            <div className="hm-conversion__copy">
              <span className="edn edn--on-dark">07 / {t('home.sections.conversion')}</span>
              <h2 id="hm-cta-title">{t('home.cta.title')}</h2>
              <p>{t('home.cta.body')}</p>
            </div>
            <div className="hm-conversion__actions btn-row">
              <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                {t('home.cta.primary')}
              </Button>
              <Button to="/service-support" variant="outline-light" size="lg">
                {t('home.cta.secondary')}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Product tile — the homepage library entry.                          */
/* ------------------------------------------------------------------ */

function ProductTile({ product, index, featured = false }) {
  const { t } = useLanguage();
  return (
    <Link
      to={`/products/${product.slug}`}
      className={`hm-tile ${featured ? 'hm-tile--featured' : ''}`}
    >
      <span className="hm-tile__media">
        <img
          src={product.mainImage}
          alt={t(product.mainImageAltKey)}
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
        />
      </span>
      <span className="hm-tile__body">
        <span className="hm-tile__num">{String(index + 1).padStart(2, '0')}</span>
        <span className="hm-tile__name">{t(product.nameKey)}</span>
        {featured && (
          <span className="hm-tile__desc">{t(product.shortDescriptionKey)}</span>
        )}
        <span className="hm-tile__cta">
          <span>{t('common.viewDetails')}</span>
          <Icon name="arrow" size={16} className="icon-dir" />
        </span>
      </span>
    </Link>
  );
}

ProductTile.propTypes = {
  product: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    mainImage: PropTypes.string,
    mainImageAltKey: PropTypes.string,
    nameKey: PropTypes.string.isRequired,
    shortDescriptionKey: PropTypes.string,
  }).isRequired,
  index: PropTypes.number.isRequired,
  featured: PropTypes.bool,
};
