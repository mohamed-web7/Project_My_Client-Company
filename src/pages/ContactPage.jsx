import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Icon from '../components/ui/Icon.jsx';
import QuoteForm from '../components/forms/QuoteForm.jsx';
import site from '../data/site.js';
import './ContactPage.css';

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow={t('contact.pageTitle')}
        title={t('contact.pageTitle')}
        lede={t('contact.pageLede')}
      />
      <Section tone="default" size="lg">
        <Container>
          <div className="contact-layout">
            <aside className="contact-info">
              <h2 className="contact-info__heading">{t('contact.info.title')}</h2>

              <div className="contact-info__row">
                <Icon name="pin" size={20} className="contact-info__icon" />
                <div>
                  <div className="contact-info__label">{t('contact.info.address')}</div>
                  <div className="contact-info__value">
                    {site.addressLines.map((line, i) => (
                      <span key={i} className="contact-info__line">{line}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-info__row">
                <Icon name="phone" size={20} className="contact-info__icon" />
                <div>
                  <div className="contact-info__label">{t('contact.info.phone')}</div>
                  <a
                    className="contact-info__value"
                    href={`tel:${site.contactPhone.replace(/\s+/g, '')}`}
                  >
                    {site.contactPhone}
                  </a>
                </div>
              </div>

              <div className="contact-info__row">
                <Icon name="mail" size={20} className="contact-info__icon" />
                <div>
                  <div className="contact-info__label">{t('contact.info.email')}</div>
                  <a className="contact-info__value" href={`mailto:${site.contactEmail}`}>
                    {site.contactEmail}
                  </a>
                </div>
              </div>

              <div className="contact-info__row">
                <Icon name="globe" size={20} className="contact-info__icon" />
                <div>
                  <div className="contact-info__label">{t('contact.info.hours')}</div>
                  <div className="contact-info__value">{t('contact.info.hoursValue')}</div>
                </div>
              </div>
            </aside>

            <div className="contact-form-wrap">
              <QuoteForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
