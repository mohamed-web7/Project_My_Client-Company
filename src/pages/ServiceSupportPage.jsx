/**
 * <ServiceSupportPage>
 * Operational service journey:
 *   1. Compact intro band.
 *   2. Eight-stage journey — 4×2 grid on desktop, vertical on mobile, with
 *      numbered chips and short, operational copy.
 *   3. Three supporting capability tiles — sample support, lead-time
 *      discipline, after-sales engineering.
 *   4. Conversion band — same shape as the QC ribbon.
 */
import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Container from '../components/layout/Container.jsx';
import Section from '../components/layout/Section.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import './ServiceSupportPage.css';

const SUPPORT_ICONS = ['compass', 'sliders', 'package', 'clipboard', 'shield', 'box', 'truck', 'wrench'];

export default function ServiceSupportPage() {
  const { t, tn } = useLanguage();
  const steps = tn('service.journey.steps') || [];
  const sections = tn('service.sections') || [];

  return (
    <>
      <PageHero
        eyebrow={t('sections.service')}
        title={t('service.pageTitle')}
        lede={t('service.pageLede')}
        sequence="04"
        tone="minimal"
        size="compact"
      />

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
      <Section tone="surface" aria-labelledby="svc-support-title">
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
