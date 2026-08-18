/**
 * QualityControlPage
 * Editorial: dark technical opening with hero lab imagery, light process
 * stepper, lab-capability composition with bordered typology.
 *
 * TRUST-SIGNAL GUARDRAIL: describes processes, not specific certifications
 * or numeric metrics.
 */
import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import labImage from '../../assets/images/Origin/origin-quality-control-lab.webp';
import productTesting from '../../assets/images/ai/product-testing.png';
import production from '../../assets/images/ai/production-line-mats.png';
import './QualityControlPage.css';

export default function QualityControlPage() {
  const { t, tn } = useLanguage();

  const stages = tn('quality.stages') || [];
  const tests = tn('quality.tests.items') || [];

  return (
    <>
      <PageHero
        eyebrow={t('nav.quality')}
        title={t('quality.pageTitle')}
        lede={t('quality.pageLede')}
        sequence="05"
        tone="minimal"
      />

      {/* Dark technical opening */}
      <section className="qc-opening" aria-labelledby="qc-process">
        <div className="qc-opening__media" aria-hidden="true">
          <img src={labImage} alt="" loading="eager" decoding="async" />
        </div>
        <Container className="qc-opening__inner">
          <div className="qc-opening__copy">
            <span className="edn edn--orange">05 — Process</span>
            <h2 className="qc-opening__title">{t('quality.process.title')}</h2>
            <p className="qc-opening__lede">{t('quality.process.body')}</p>
          </div>
        </Container>
      </section>

      {/* Light process stepper */}
      <Section tone="light" aria-label={t('quality.process.title')}>
        <Container>
          <ol className="qc-stages">
            {stages.map((s, i) => (
              <Reveal key={i} as="li" className="qc-stage" delay={i * 60}>
                <span className="qc-stage__num">{String(i + 1).padStart(2, '0')}</span>
                <div className="qc-stage__bar" aria-hidden="true" />
                <h3 className="qc-stage__title">{s.title}</h3>
                <p className="qc-stage__body">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Lab capability composition */}
      <Section tone="surface" aria-labelledby="qc-tests">
        <Container>
          <div className="qc-lab">
            <Reveal className="qc-lab__media">
              <img src={productTesting} alt="" loading="lazy" decoding="async" />
              <span className="qc-lab__badge">
                <Icon name="shield" size={18} />
                <span>{t('quality.tests.title')}</span>
              </span>
            </Reveal>
            <div className="qc-lab__body">
              <Reveal>
                <span className="edn">06 — Capability</span>
                <h2 className="qc-lab__title" id="qc-tests">{t('quality.tests.title')}</h2>
                <p className="qc-lab__lede">{t('quality.tests.intro')}</p>
              </Reveal>
              <ul className="qc-tests">
                {tests.map((tst, i) => (
                  <Reveal key={i} as="li" className="qc-test" delay={i * 50}>
                    <span className="qc-test__num">{String(i + 1).padStart(2, '0')}</span>
                    <div className="qc-test__body">
                      <h4 className="qc-test__title">{tst.title}</h4>
                      <p className="qc-test__text">{tst.body}</p>
                    </div>
                  </Reveal>
                ))}
              </ul>
              <Reveal>
                <p className="qc-lab__footnote">{t('home.quality.cta')}</p>
                <div>
                  <Button to="/contact" variant="primary" size="md" iconRight="arrow">
                    {t('common.contactUs')}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <Reveal className="qc-ribbon">
            <img src={production} alt="" loading="lazy" decoding="async" />
            <div className="qc-ribbon__copy">
              <h3 className="qc-ribbon__title">{t('quality.process.title')}</h3>
              <p className="qc-ribbon__text">{t('home.factory.body')}</p>
              <Button to="/about" variant="outline" iconRight="arrow">
                {t('common.learnMore')}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}