import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Container from './Container.jsx';
import Icon from '../ui/Icon.jsx';
import Button from '../ui/Button.jsx';
import site from '../../data/site.js';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer__top">
        <Container>
          <div className="site-footer__statement">
            <p className="site-footer__statement-text">{t('footer.statement')}</p>
            <div className="site-footer__statement-meta">
              <p className="site-footer__statement-lead">{t('footer.statementLead')}</p>
              <Button to="/contact" variant="primary" size="md" iconRight="arrow">
                {t('nav.quote')}
              </Button>
            </div>
          </div>

          <div className="site-footer__cols">
            <div className="site-footer__brand">
              <div className="site-footer__brand-row">
                <img src={site.logo} alt="" width="36" height="36" loading="lazy" decoding="async" className="site-footer__logo" />
                <span className="site-footer__brand-name">{site.name}</span>
              </div>
              <p className="site-footer__tagline">{t('footer.tagline')}</p>
            </div>

            <div>
              <h4 className="site-footer__heading">{t('footer.explore')}</h4>
              <ul className="site-footer__list">
                <li><Link to="/products">{t('nav.products')}</Link></li>
                <li><Link to="/applications">{t('nav.applications')}</Link></li>
                <li><Link to="/service-support">{t('nav.service')}</Link></li>
                <li><Link to="/quality-control">{t('nav.quality')}</Link></li>
                <li><Link to="/about">{t('nav.about')}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="site-footer__heading">{t('footer.company')}</h4>
              <ul className="site-footer__list">
                <li><Link to="/about">{t('footer.story')}</Link></li>
                <li><Link to="/contact">{t('nav.contact')}</Link></li>
                <li><Link to="/privacy">{t('footer.privacy')}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="site-footer__heading">{t('footer.contact')}</h4>
              <ul className="site-footer__list site-footer__list--contact">
                <li className="site-footer__contact-item">
                  <Icon name="pin" size={18} className="site-footer__icon" />
                  <span>
                    {site.addressLines.map((line, i) => (
                      <span key={i} className="site-footer__line">{line}</span>
                    ))}
                  </span>
                </li>
                <li className="site-footer__contact-item">
                  <Icon name="mail" size={18} className="site-footer__icon" />
                  <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
                </li>
                <li className="site-footer__contact-item">
                  <Icon name="phone" size={18} className="site-footer__icon" />
                  <a href={`tel:${site.contactPhone.replace(/\s+/g, '')}`}>{site.contactPhone}</a>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </div>

      <div className="site-footer__bottom">
        <Container>
          <div className="site-footer__bottom-row">
            <p>© {year} {site.legalName}. {t('footer.rights')}</p>
            <ul className="site-footer__legal-list">
              <li><Link to="/privacy">{t('footer.privacy')}</Link></li>
              <li><Link to="/contact">{t('footer.contact')}</Link></li>
            </ul>
          </div>
        </Container>
      </div>
    </footer>
  );
}
