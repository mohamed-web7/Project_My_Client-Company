import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeading from '../layout/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import Icon from '../ui/Icon.jsx';
import './ApplicationsStrip.css';

export default function ApplicationsStrip({ applications }) {
  const { t } = useLanguage();
  return (
    <Section tone="surface" size="lg" aria-labelledby="apps-heading">
      <Container>
        <SectionHeading
          eyebrow={t('home.applications.eyebrow')}
          title={t('home.applications.title')}
          lede={t('home.applications.lede')}
        />
        <ul className="apps-strip">
          {applications.map((app, i) => (
            <Reveal key={app.id} as="li" delay={i * 50}>
              <Link
                to={app.to || `/applications?app=${app.id}`}
                className="apps-strip__card"
              >
                <div className="apps-strip__icon-wrap">
                  <Icon name={app.icon || 'layers'} size={26} />
                </div>
                <div className="apps-strip__body">
                  <h3 className="apps-strip__title">{t(app.titleKey)}</h3>
                  <p className="apps-strip__body-text">{t(app.summaryKey)}</p>
                </div>
                <Icon name="chevron" size={18} className="apps-strip__arrow icon-chevron" />
              </Link>
            </Reveal>
          ))}
        </ul>
        <div className="apps-strip__actions">
          <Button to="/applications" variant="outline" iconRight="arrow">
            {t('home.applications.cta')}
          </Button>
        </div>
      </Container>
    </Section>
  );
}

ApplicationsStrip.propTypes = { applications: PropTypes.array.isRequired };
