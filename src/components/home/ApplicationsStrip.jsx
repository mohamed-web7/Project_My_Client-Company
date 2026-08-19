import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeader from '../editorial/SectionHeader.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import Icon from '../ui/Icon.jsx';
import './ApplicationsStrip.css';

/**
 * Static image-by-application mapping (image routes already in
 * assets/images/, no fabricated references).
 */
const APP_IMAGE = {
  gym: 'assets/images/Origin/gym-showroom.webp',
  playground: 'assets/images/Origin/playground-rubber-mat.webp',
  sports: 'assets/images/ai/industrial-gym-floor.webp',
  industrial: 'assets/images/ai/warehouse-rubber-products.webp',
  acoustic: 'assets/images/ai/production-line-mats.webp',
  landscaping: 'assets/images/ai/rubber-rolls-production.webp',
};

export default function ApplicationsStrip({ applications }) {
  const { t } = useLanguage();
  if (!applications?.length) return null;

  return (
    <Section tone="light" aria-labelledby="apps-heading">
      <Container>
        <SectionHeader
          number="03"
          eyebrow={t('home.applications.eyebrow')}
          title={t('home.applications.title')}
          lede={t('home.applications.lede')}
          tone="dark"
        />

        <div className="apps">
          {applications.map((app, i) => {
            const flip = i % 2 === 1;
            const image = APP_IMAGE[app.id] || APP_IMAGE.industrial;
            return (
              <Reveal key={app.id} className={`app-row ${flip ? 'app-row--flip' : ''}`}>
                <figure className="app-row__media">
                  <img src={image} alt="" loading="lazy" decoding="async" />
                </figure>
                <div className="app-row__body">
                  <div className="app-row__meta">
                    <span className="app-row__num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="app-row__sep" aria-hidden="true" />
                    <span className="app-row__tag">{t('home.applications.envTag')}</span>
                  </div>
                  <h3 className="app-row__title">{t(app.titleKey)}</h3>
                  <p className="app-row__text">{t(app.bodyKey || app.summaryKey)}</p>
                  <Link
                    to={app.to || `/applications?app=${app.id}`}
                    className="app-row__link"
                  >
                    {t('home.applications.exploreCta')}
                    <Icon name="arrow" size={18} />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="apps__actions">
          <Button to="/applications" variant="outline" iconRight="arrow">
            {t('home.applications.cta')}
          </Button>
        </div>
      </Container>
    </Section>
  );
}

ApplicationsStrip.propTypes = {
  applications: PropTypes.array.isRequired,
};
