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
      <Section tone="default" size="md">
        <Container>
          <div className="privacy-prose">
            <header style={{ marginBottom: 'var(--sp-6)', paddingBottom: 'var(--sp-4)', borderBottom: '1px solid var(--c-hairline)' }}>
              <span className="edn">Legal / Privacy</span>
              <h1 style={{ fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)', margin: 'var(--sp-2) 0 0', fontWeight: 700 }}>{t('legal.privacyTitle')}</h1>
              <p style={{ color: 'var(--c-text-2)', margin: 'var(--sp-2) 0 0' }}>{t('legal.privacyIntro')}</p>
            </header>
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
