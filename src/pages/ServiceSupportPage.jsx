/**
 * <ServiceSupportPage>
 * Operational service journey:
 *   1. Compact intro band.
 *   2. Featured OEM/Customization block — large surface with key capabilities
 *      (sourced from translations, no invented claims).
 *   3. Remaining seven-stage journey grid — icons, numbers, hairline borders.
 *   4. Supporting capability tiles — sample, lead time, after-sales.
 *   5. Navy conversion band.
 *
 * The OEM step (journey.steps[1]) is rendered BOTH inside the featured block
 * AND inside the journey grid, so the eight-stage count remains intact.
 */
import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Container from '../components/layout/Container.jsx';
import Section from '../components/layout/Section.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import { img } from '../data/assets.js';
import './ServiceSupportPage.css';

const SUPPORT_ICONS = ['compass', 'sliders', 'package', 'clipboard', 'shield', 'box', 'truck', 'wrench'];

const OEM_CAPABILITIES = [
  { id: 'dimensions',  icon: 'gauge',       key: 'service.oem.dimensions' },
  { id: 'thickness',   icon: 'layers',      key: 'service.oem.thickness' },
  { id: 'colors',      icon: 'sliders',     key: 'service.oem.colors' },
  { id: 'packaging',   icon: 'package',     key: 'service.oem.packaging' },
  { id: 'branding',    icon: 'shield',      key: 'service.oem.branding' },
];

export default function ServiceSupportPage() {
  const { t, tn } = useLanguage();
  const steps = tn('service.journey.steps') || [];
  const sections = tn('service.sections') || [];

  // The featured block surfaces the existing OEM step (index 1) in a wider
  // composition; the journey grid still lists all eight stages.
  const oem = steps[1];

  return (
    <>
      <header className="svc-page-hero">
        <Container>
          <Reveal className="svc-page-hero__inner">
            <span className="edn">04 — {t('sections.service')}</span>
            <h1 className="svc-page-hero__title">{t('service.pageTitle')}</h1>
            <p className="svc-page-hero__lede">{t('service.pageLede')}</p>
          </Reveal>
        </Container>
      </header>


      {/* Featured OEM / Customization block — §38 */}
      <Section tone="surface" aria-labelledby="svc-oem-title">
        <Container>
          <Reveal className="svc-oem">
            <div className="svc-oem__media" aria-hidden="true">
              <img src={img.matInstallation} alt="" loading="lazy" decoding="async" />
              <span className="svc-oem__badge">
                <Icon name="shield" size={16} />
                <span>02</span>
              </span>
            </div>

            <div className="svc-oem__copy">
              <span className="edn">— {t('service.oem.eyebrow')}</span>
              <h2 className="svc-oem__title" id="svc-oem-title">
                {t('service.oem.title')}
              </h2>
              <p className="svc-oem__lede">
                {oem ? oem.text : t('service.pageLede')}
              </p>

              <ul className="svc-oem__caps">
                {OEM_CAPABILITIES.map((c) => (
                  <li key={c.id} className="svc-oem__cap">
                    <span className="svc-oem__cap-icon">
                      <Icon name={c.icon} size={18} />
                    </span>
                    <span className="svc-oem__cap-label">{t(c.key)}</span>
                  </li>
                ))}
              </ul>

              <div className="svc-oem__actions">
                <Button to="/contact" variant="primary" size="md" iconRight="arrow">
                  {t('common.requestQuote')}
                </Button>
                <Button to="/products" variant="outline" size="md">
                  {t('common.exploreProducts')}
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Eight-stage operational journey */}
      <Section tone="light" aria-labelledby="svc-journey-title">
        <Container>
          <div className="svc-journey">
            <header className="svc-journey__intro">
              <Reveal>
                <span className="edn">04 — {t('service.journey.eyebrow')}</span>
                <h2 className="svc-journey__title" id="svc-journey-title">
                  {t('service.journey.title')}
                </h2>
                <p className="svc-journey__lede">{t('service.journey.lede')}</p>
              </Reveal>
            </header>

            <ol className="svc-grid">
              {steps.map((step, i) => (
                <Reveal
                  key={i}
                  as="li"
                  className="svc-step"
                  delay={i * 40}
                >
                  <span className="svc-step__head">
                    <Icon
                      name={SUPPORT_ICONS[i % SUPPORT_ICONS.length]}
                      size={18}
                      className="svc-step__icon"
                    />
                    <span className="svc-step__num">{String(i + 1).padStart(2, '0')}</span>
                  </span>
                  <h3 className="svc-step__title">{step.label}</h3>
                  <p className="svc-step__text">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Three supporting capability tiles — pulled from sections */}
      <Section tone="default" aria-labelledby="svc-support-title">
        <Container>
          <header className="svc-support__intro">
            <Reveal>
              <span className="edn">— {t('sections.service')}</span>
              <h2 className="svc-support__title" id="svc-support-title">
                {t('service.pageTitle')}
              </h2>
            </Reveal>
          </header>

          <ul className="svc-support__grid">
            {sections.map((s, i) => (
              <Reveal key={i} as="li" className="svc-tile" delay={i * 50}>
                <span className="svc-tile__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="svc-tile__title">{s.title}</h3>
                <p className="svc-tile__body">{s.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Conversion band */}
      <Section tone="default" className="svc-conversion">
        <Container>
          <div className="svc-conversion__inner">
            <span className="edn">— {t('sections.service')}</span>
            <h2>{t('home.cta.title')}</h2>
            <p>{t('home.cta.body')}</p>
            <div className="svc-conversion__actions">
              <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                {t('common.requestQuote')}
              </Button>
              <Button to="/products" variant="ghost-light" size="lg">
                {t('common.exploreProducts')}
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
