/**
 * <ContactPage>
 * Premium B2B procurement surface:
 *   1. Compact intro band — page sequence, eyebrow, title, lede.
 *   2. Sidebar — sticky contact directory with reach-the-team composition
 *      (email/phone/address/hours + response window note).
 *   3. Main — engineering-style procurement form (QuoteForm).
 *
 * Layout: 0.85fr sidebar / 1.15fr form on desktop, single column on tablet.
 * Sticky sidebar stops short of the form footer.
 */
import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Icon from '../components/ui/Icon.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import QuoteForm from '../components/forms/QuoteForm.jsx';
import site from '../data/site.js';
import './ContactPage.css';

export default function ContactPage() {
  const { t, tn } = useLanguage();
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
            <Reveal className="contact-info" aria-labelledby="contact-info-heading">
              <header className="contact-info__head">
                <span className="edn">06 — {t('contact.infoEyebrow')}</span>
                <h2 className="contact-info__heading" id="contact-info-heading">
                  {t('contact.info.title')}
                </h2>
                <p className="contact-info__lede">{t('contact.pageLede')}</p>
              </header>

              <ul className="contact-info__list">
                <li className="contact-info__row">
                  <Icon name="pin" size={20} className="contact-info__icon" />
                  <div className="contact-info__cell">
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
                  <div className="contact-info__cell">
                    <div className="contact-info__label">{t('contact.info.phone')}</div>
                    <a
                      className="contact-info__value contact-info__value--link"
                      href={`tel:${site.contactPhone.replace(/\s+/g, '')}`}
                    >
                      {site.contactPhone}
                    </a>
                  </div>
                </li>

                <li className="contact-info__row">
                  <Icon name="mail" size={20} className="contact-info__icon" />
                  <div className="contact-info__cell">
                    <div className="contact-info__label">{t('contact.info.email')}</div>
                    <a
                      className="contact-info__value contact-info__value--link"
                      href={`mailto:${site.contactEmail}`}
                    >
                      {site.contactEmail}
                    </a>
                  </div>
                </li>

                <li className="contact-info__row">
                  <Icon name="globe" size={20} className="contact-info__icon" />
                  <div className="contact-info__cell">
                    <div className="contact-info__label">{t('contact.info.hours')}</div>
                    <div className="contact-info__value">{t('contact.info.hoursValue')}</div>
                  </div>
                </li>
              </ul>

              <aside className="contact-info__note" aria-label={t('contact.responseTitle')}>
                <Icon name="clock" size={16} className="contact-info__note-icon" />
                <div className="contact-info__note-body">
                  <div className="contact-info__note-title">{t('contact.responseTitle')}</div>
                  <ol className="contact-info__steps">
                    {(tn('contact.responseSteps') || []).map((step, i) => (
                      <li key={i} className="contact-info__step">
                        <span className="contact-info__step-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="contact-info__step-text">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>
            </Reveal>

            <div className="contact-form-wrap">
              <QuoteForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
