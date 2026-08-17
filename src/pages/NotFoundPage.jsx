import { useLanguage } from '../i18n/LanguageContext.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Button from '../components/ui/Button.jsx';
import './NotFoundPage.css';

export default function NotFoundPage() {
  const { t } = useLanguage();
  return (
    <Section tone="default" size="xl">
      <Container>
        <div className="nf">
          <span className="nf__code">404</span>
          <h1 className="nf__title">{t('common.notFoundTitle')}</h1>
          <p className="nf__body">{t('common.notFoundBody')}</p>
          <div className="nf__ctas">
            <Button to="/" variant="primary" size="md" iconRight="arrow">
              {t('common.goHome')}
            </Button>
            <Button to="/products" variant="outline" size="md" iconRight="arrow">
              {t('common.products')}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
