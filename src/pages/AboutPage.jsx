import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { aerial, facility, interior, rubberRolls } from '../data/visuals.js';
import './AboutPage.css';

export default function AboutPage() {
  const { t, tn } = useLanguage();
  const capabilityItems = tn('about.capability.items') || [];

  return (
    <>
      <PageHero
        eyebrow={t('about.hero.eyebrow')}
        title={t('about.hero.title')}
        lede={t('about.hero.lede')}
        imageSrc={facility}
        sequence="01"
        tone="image"
      />

      <Section className="about-introduction" tone="surface">
        <Container>
          <div className="about-introduction__layout">
            <Reveal className="about-introduction__lead">
              <span className="edn">01 / Manufacturing identity</span>
              <p className="about-introduction__display">{t('about.story.title')}</p>
            </Reveal>
            <Reveal className="about-introduction__body" delay={90}>
              <p>{t('about.story.body')}</p>
              <div className="about-introduction__rule" />
              <span>FEIYU INDUSTRIE / B2B manufacturing</span>
            </Reveal>
          </div>
          <Reveal className="about-introduction__wide" delay={120}>
            <img src={aerial} alt="" loading="lazy" decoding="async" />
          </Reveal>
        </Container>
      </Section>

      <Section className="about-process" tone="default">
        <Container>
          <div className="about-process__heading">
            <div>
              <span className="edn">02 / Controlled process</span>
              <h2>{t('about.capability.title')}</h2>
            </div>
            <p>{t('about.hero.lede')}</p>
          </div>
          <ol className="about-process__timeline">
            {capabilityItems.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 55}>
                <span className="about-process__number">{String(index + 1).padStart(2, '0')}</span>
                <div className="about-process__line" />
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
              <span className="edn">03 / Factory to shipment</span>
              <h2>{t('about.mission.title')}</h2>
              <p>{t('about.mission.body')}</p>
              <Button to="/contact" variant="primary" iconRight="arrow">{t('common.contactUs')}</Button>
            </Reveal>
            <Reveal className="about-factory-story__image about-factory-story__image--small" delay={170}>
              <img src={interior} alt="" loading="lazy" decoding="async" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
