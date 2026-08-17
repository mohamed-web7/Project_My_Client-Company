import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import './PrivacyPage.css';

export default function PrivacyPage() {
  const { t, tn } = useLanguage();
  const items = tn('legal.items') || [];
  return (
    <>
      <PageHero
        eyebrow={t('legal.privacyTitle')}
        title={t('legal.privacyTitle')}
        lede={t('legal.privacyIntro')}
      />
      <Section tone="default" size="md">
        <Container>
          <div className="privacy-prose">
            {Array.isArray(items) && items.map((it, i) => (
              <section key={i} className="privacy-block">
                <h2>{it.title}</h2>
                <p>{it.body}</p>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
