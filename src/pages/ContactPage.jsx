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
        eyebrow={t('sections.contact')}
        title={t('contact.pageTitle')}
        lede={t('contact.pageLede')}
        sequence="06"
        tone="minimal"
        size="compact"
      />

      <Section tone="light" className="contact-page__layout">
        <Container>
          <div className="contact-layout">
            <aside className="contact-info" aria-labelledby="contact-info-heading">
              <span className="edn">— Reach the team</span>
              <h2 className="contact-info__heading" id="contact-info-heading">
                {t('contact.info.title')}
              </h2>
              <p className="contact-info__lede">{t('contact.pageLede')}</p>

              <ul className="contact-info__list">
                <li className="contact-info__row">
                  <Icon name="pin" size={20} className="contact-info__icon" />
                  <div>
                    <div className="contact-info__label">{t('contact.info.address')}</div>
                    <div className="contact-info__value">
                      {site.addressLines.map((line, i) => (
                        <span key={i} className="contact-info__line">{line}</span>
                      ))}
                    </div>
                  </div>
                </li>

                <li className="contact-info__row">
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
                </li>

                <li className="contact-info__row">
                  <Icon name="mail" size={20} className="contact-info__icon" />
                  <div>
                    <div className="contact-info__label">{t('contact.info.email')}</div>
                    <a className="contact-info__value" href={`mailto:${site.contactEmail}`}>
                      {site.contactEmail}
                    </a>
                  </div>
                </li>

                <li className="contact-info__row">
                  <Icon name="globe" size={20} className="contact-info__icon" />
                  <div>
                    <div className="contact-info__label">{t('contact.info.hours')}</div>
                    <div className="contact-info__value">{t('contact.info.hoursValue')}</div>
                  </div>
                </li>
              </ul>
            </aside>

            <div className="contact-form-wrap">
              <span className="edn">— Project discussion</span>
              <QuoteForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}