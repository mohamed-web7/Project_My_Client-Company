import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Container from '../components/layout/Container.jsx';
import Section from '../components/layout/Section.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import './ServiceSupportPage.css';

/**
 * <ServiceSupportPage>
 * Editorial numbered journey — 8 vertical steps. The data file contains
 * 5 service sections; this page composes them with 3 inbound-project
 * phases (sample, lead-time, after-sales) drawn from translations.
 */
const TRANSLATION_STEPS = [
  'step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7', 'step8',
];

export default function ServiceSupportPage() {
  const { t, tn } = useLanguage();
  const sections = tn('service.sections') || [];

  const composed = TRANSLATION_STEPS.map((key, i) => {
    const item = sections[i];
    const labelKey = `service.journey.${key}.label`;
    const textKey = `service.journey.${key}.text`;
    return {
      label: t(labelKey) || (item && item.title) || '',
      text: t(textKey) || (item && item.body) || '',
    };
  });

  return (
    <>
      <PageHero
        eyebrow={t('sections.service')}
        title={t('service.pageTitle')}
        lede={t('service.pageLede')}
        sequence="04"
        tone="split"
        imageSrc="assets/images/ai/product-consultation.png"
        imageAlt={t('service.pageTitle')}
      />

      <Section tone="light">
        <Container>
          <div className="svc">
            <div className="svc__intro">
              <span className="edn">04 — Project journey</span>
              <h2 className="svc__title">{t('service.pageTitle')}</h2>
              <p className="svc__lede">{t('service.pageLede')}</p>
            </div>

            <ol className="svc-journey">
              {composed.map((step, i) => (
                <Reveal key={i} as="li" className="svc-step">
                  <div className="svc-step__num">
                    <span className="svc-step__num-value">{String(i + 1).padStart(2, '0')}</span>
                    <span className="svc-step__num-bar" aria-hidden="true" />
                  </div>
                  <div className="svc-step__body">
                    <h3 className="svc-step__title">{step.label}</h3>
                    <p className="svc-step__text">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <Reveal className="svc-cta-band">
            <div className="svc-cta-band__copy">
              <span className="edn" style={{ color: 'rgba(255,255,255,0.7)' }}>— End / Next</span>
              <h3 className="svc-cta-band__title">{t('home.cta.title')}</h3>
              <p className="svc-cta-band__text">{t('home.cta.body')}</p>
            </div>
            <div className="svc-cta-band__actions">
              <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                {t('common.requestQuote')}
              </Button>
              <Button to="/products" variant="outline" size="lg" iconRight="arrow">
                {t('common.exploreProducts')}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
