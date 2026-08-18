/**
 * <AboutPage>
 * Editorial company narrative. No giant blue hero — uses a compact
 * intro (tone="minimal") then asymmetric editorial sections: statement,
 * wide aerial, controlled process timeline, factory story asymmetric grid,
 * conversion.
 */
import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { aerial, interior, rubberRolls, productionLine } from '../data/visuals.js';
import './AboutPage.css';

export default function AboutPage() {
  const { t, tn } = useLanguage();
  const capabilityItems = tn('about.capability.items') || [];
  const values = tn('about.values.items') || [];

  return (
    <>
      <PageHero
        eyebrow={t('about.hero.eyebrow')}
        title={t('about.hero.title')}
        lede={t('about.hero.lede')}
        sequence="01"
        tone="minimal"
        size="compact"
      />

      <Section className="about-introduction" tone="surface">
        <Container>
          <div className="about-introduction__layout">
            <Reveal className="about-introduction__lead">
              <span className="edn">01 — Manufacturing identity</span>
              <p className="about-introduction__display">{t('about.story.title')}</p>
            </Reveal>
            <Reveal className="about-introduction__body" delay={90}>
              <p>{t('about.story.body')}</p>
              <div className="about-introduction__rule" />
              <span className="about-introduction__signature">
                FEIYU INDUSTRIE <span aria-hidden="true">·</span> B2B manufacturing
              </span>
            </Reveal>
          </div>
          <Reveal className="about-introduction__wide" delay={120}>
            <figure className="about-introduction__figure">
              <img src={aerial} alt="" loading="lazy" decoding="async" />
              <figcaption>
                <span className="edn">Plate 01</span>
                Integrated production environment
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </Section>

      <Section className="about-process" tone="default">
        <Container>
          <header className="about-process__heading">
            <div>
              <span className="edn">02 — Controlled process</span>
              <h2>{t('about.capability.title')}</h2>
            </div>
            <p>{t('about.capability.lede')}</p>
          </header>
          <ol className="about-process__timeline">
            {capabilityItems.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 55} className="about-process__step">
                <span className="about-process__number">{String(index + 1).padStart(2, '0')}</span>
                <div className="about-process__rule" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <section className="about-factory-story">
        <Container>
          <div className="about-factory-story__grid">
            <Reveal className="about-factory-story__image about-factory-story__image--tall">
              <img src={rubberRolls} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="about-factory-story__copy" delay={100}>
              <span className="edn">03 — Factory to shipment</span>
              <h2>{t('about.mission.title')}</h2>
              <p>{t('about.mission.body')}</p>
              <Button to="/contact" variant="primary" iconRight="arrow">
                {t('common.contactUs')}
              </Button>
            </Reveal>
            <Reveal className="about-factory-story__image about-factory-story__image--small" delay={170}>
              <img src={interior} alt="" loading="lazy" decoding="async" />
            </Reveal>
            <Reveal className="about-factory-story__image about-factory-story__image--wide" delay={210}>
              <img src={productionLine} alt="" loading="lazy" decoding="async" />
            </Reveal>
          </div>
        </Container>
      </section>

      {values.length > 0 && (
        <Section className="about-values" tone="surface">
          <Container>
            <header className="about-values__heading">
              <span className="edn">04 — Operating principles</span>
              <h2>{t('about.values.title')}</h2>
            </header>
            <ul className="about-values__list">
              {values.map((v, i) => (
                <Reveal as="li" key={v.title} delay={i * 60}>
                  <span className="about-values__num">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <Section className="about-conversion" tone="default">
        <Container>
          <div className="about-conversion__inner">
            <span className="edn">05 — Work with our team</span>
            <h2>{t('about.cta.title')}</h2>
            <p>{t('about.cta.body')}</p>
            <div className="about-conversion__actions">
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