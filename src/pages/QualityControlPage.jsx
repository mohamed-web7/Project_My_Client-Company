import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/layout/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import qcImage from '../../assets/images/ai/product-testing.png';
import './QualityControlPage.css';

/**
 * QualityControlPage
 * TRUST-SIGNAL GUARDRAIL: describes processes, not specific certifications
 * or numeric metrics. No "ISO 9001 / 14001 / REACH / RoHS / EN 1177"
 * references without proof.
 */
export default function QualityControlPage() {
  const { t, tn } = useLanguage();

  const stages = tn('quality.stages') || [];
  const tests = tn('quality.tests') || [];

  return (
    <>
      <PageHero
        eyebrow={t('quality.pageTitle')}
        title={t('quality.pageTitle')}
        lede={t('quality.pageLede')}
      />
      <Section tone="surface" size="lg" aria-labelledby="qc-process">
        <Container>
          <SectionHeading
            eyebrow={t('quality.process.title')}
            title={t('quality.process.title')}
            lede={t('quality.process.body')}
          />
          <div className="qc-stages">
            {stages.map((s, i) => (
              <Reveal key={i} className="qc-stage" delay={i * 80}>
                <span className="qc-stage__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="qc-stage__title">{s.title}</h3>
                <p className="qc-stage__body">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="default" size="lg">
        <Container>
          <div className="qc-row">
            <Reveal className="qc-row__media">
              <img src={qcImage} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="qc-row__text" delay={120}>
              <SectionHeading
                eyebrow={t('quality.tests.title')}
                title={t('quality.tests.title')}
                lede={t('quality.tests.intro')}
              />
              <ul className="qc-tests">
                {tests.map((tst, i) => (
                  <li key={i} className="qc-test">
                    <Icon name="check" size={18} />
                    <div>
                      <h4 className="qc-test__title">{tst.title}</h4>
                      <p className="qc-test__body">{tst.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="qc-row__cta">
                <Button to="/contact" variant="primary" iconRight="arrow">
                  {t('common.contactUs')}
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
    </>
  );
}
