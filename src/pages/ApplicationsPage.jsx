import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Card from '../components/ui/Card.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import Button from '../components/ui/Button.jsx';
import applications from '../data/applications.js';
import products from '../data/products.js';
import { Link } from 'react-router-dom';
import './ApplicationsPage.css';

export default function ApplicationsPage() {
  const { t, tn } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow={t('applications.pageTitle')}
        title={t('applications.pageTitle')}
        lede={t('applications.pageLede')}
      />
      <Section tone="default" size="lg">
        <Container>
          <ul className="apps-list">
            {applications.map((app, i) => {
              const matches = products.filter(
                (p) => p.applicationIds?.includes(app.id) && p.status === 'available',
              );
              const body = tn(`applications.items.${app.id}.body`) || [];
              return (
                <Reveal as="li" key={app.id} delay={i * 70} className="apps-list__row">
                  <Card tone="default" padding="lg" elevation={1}>
                    <div className="apps-list__head">
                      <span className="apps-list__icon" aria-hidden="true">
                        <Icon name={app.icon || 'layers'} size={28} />
                      </span>
                      <h2 className="apps-list__title">{t(app.titleKey)}</h2>
                    </div>
                    <p className="apps-list__summary">{t(app.summaryKey)}</p>
                    <p className="apps-list__body">
                      {typeof body === 'string' ? body : ''}
                    </p>
                    {matches.length > 0 && (
                      <div className="apps-list__products">
                        <h3 className="apps-list__subheading">
                          {t('products.pageTitle')}
                        </h3>
                        <div className="apps-list__chips">
                          {matches.map((p) => (
                            <Link
                              key={p.slug}
                              to={`/products/${p.slug}`}
                              className="apps-list__chip"
                            >
                              {t(p.nameKey)}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </Card>
                </Reveal>
              );
            })}
          </ul>
          <div className="apps-list__cta">
            <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
              {t('common.getQuote')}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
