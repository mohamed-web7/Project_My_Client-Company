import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import './ServiceSupportPage.css';

const ICONS = ['wrench', 'shield', 'truck', 'globe', 'phone'];

export default function ServiceSupportPage() {
  const { t, tn } = useLanguage();
  const sections = tn('service.sections') || [];
  return (
    <>
      <PageHero
        eyebrow={t('service.pageTitle')}
        title={t('service.pageTitle')}
        lede={t('service.pageLede')}
      />
      <Section tone="default" size="lg">
        <Container>
          <ul className="svc-list">
            {sections.map((s, i) => (
              <Reveal key={i} as="li" delay={i * 60} className="svc-list__row">
                <Card padding="lg">
                  <div className="svc-list__head">
                    <span className="svc-list__icon" aria-hidden="true">
                      <Icon name={ICONS[i] || 'wrench'} size={26} />
                    </span>
                    <h2 className="svc-list__title">{s.title}</h2>
                  </div>
                  <p className="svc-list__body">{s.body}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
          <div className="svc-list__cta">
            <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
              {t('common.contactUs')}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
