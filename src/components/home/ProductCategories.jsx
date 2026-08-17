import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeading from '../layout/SectionHeading.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import Icon from '../ui/Icon.jsx';
import './ProductCategories.css';

export default function ProductCategories({ categories, products }) {
  const { t } = useLanguage();
  return (
    <Section tone="default" size="lg" aria-labelledby="cat-heading">
      <Container>
        <SectionHeading
          eyebrow={t('home.categories.eyebrow')}
          title={t('home.categories.title')}
          lede={t('home.categories.lede')}
        />
        <ul className="cat-grid">
          {categories.map((cat, i) => {
            const matchProducts = products.filter((p) => p.category === cat.id && p.status === 'available');
            const lead = matchProducts[0];
            return (
              <Reveal key={cat.id} as="li" delay={i * 60} className="cat-card">
                <Link to={`/products?category=${cat.id}`} className="cat-card__link">
                  <div className="cat-card__media">
                    {lead ? (
                      <img src={lead.mainImage} alt="" loading="lazy" decoding="async" />
                    ) : (
                      <div className="cat-card__media-placeholder" aria-hidden="true" />
                    )}
                  </div>
                  <div className="cat-card__body">
                    <h3 className="cat-card__title">{t(cat.labelKey)}</h3>
                    <p className="cat-card__body-text">{t(cat.descriptionKey)}</p>
                    <span className="cat-card__arrow" aria-hidden="true">
                      <Icon name="arrow" size={18} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
        <div className="cat-actions">
          <Button to="/products" variant="outline" size="md" iconRight="arrow">
            {t('home.categories.cta')}
          </Button>
        </div>
      </Container>
    </Section>
  );
}

ProductCategories.propTypes = {
  categories: PropTypes.array.isRequired,
  products: PropTypes.array.isRequired,
};
