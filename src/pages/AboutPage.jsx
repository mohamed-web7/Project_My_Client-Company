import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import SectionHeading from '../components/layout/SectionHeading.jsx';
import Card from '../components/ui/Card.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import aboutImage from '../../assets/images/ai/company-facility-exterior.png';
import './AboutPage.css';

const ICON_BY_INDEX = ['factory', 'wrench', 'shield', 'search', 'tractor', 'truck'];

export default function AboutPage() {
  const { t, tn } = useLanguage();
  const capabilityItems = tn('about.capability.items') || [];
  return (
    <>
      <PageHero
        eyebrow={t('about.hero.eyebrow')}
        title={t('about.hero.title')}
        lede={t('about.hero.lede')}
      />
      <Section tone="surface" size="lg">
        <Container>
          <div className="about-row">
            <Reveal className="about-row__text">
              <SectionHeading
                eyebrow={t('about.story.title')}
                title={t('about.story.title')}
                lede={t('about.story.body')}
              />
            </Reveal>
            <Reveal className="about-row__media" delay={100}>
              <img src={aboutImage} alt="" loading="lazy" decoding="async" />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="default" size="lg" aria-labelledby="cap-heading">
        <Container>
          <SectionHeading
            eyebrow={t('about.capability.title')}
            title={t('about.capability.title')}
            align="center"
          />
          <div className="cap-grid">
            {capabilityItems.map((it, i) => (
              <Reveal key={i} delay={i * 50}>
                <Card className="cap-card">
                  <span className="cap-card__icon" aria-hidden="true">
                    <Icon name={ICON_BY_INDEX[i] || 'factory'} size={26} />
                  </span>
                  <h3 className="cap-card__title">{it.title}</h3>
                  <p className="cap-card__body">{it.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="surface" size="md">
        <Container>
          <Reveal className="mission-block">
            <SectionHeading
              eyebrow={t('about.mission.title')}
              title={t('about.mission.title')}
              lede={t('about.mission.body')}
              align="center"
            />
            <div className="mission-actions">
              <Button to="/contact" variant="primary" iconRight="arrow">
                {t('common.contactUs')}
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
