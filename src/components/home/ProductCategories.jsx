import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import Section from '../layout/Section.jsx';
import Container from '../layout/Container.jsx';
import SectionHeader from '../editorial/SectionHeader.jsx';
import Button from '../ui/Button.jsx';
import Reveal from '../ui/Reveal.jsx';
import Icon from '../ui/Icon.jsx';
import './ProductCategories.css';

export default function ProductCategories({ categories, products }) {
  const { t } = useLanguage();
  if (!categories?.length) return null;

  const featured = categories[0];
  const rest = categories.slice(1, 5);

  const leadOf = (cat) => products.find((p) => p.category === cat.id && p.status === 'available');

  return (
    <Section tone="light" aria-labelledby="cat-heading">
      <Container>
        <SectionHeader
          number="02"
          eyebrow={t('home.categories.eyebrow')}
          title={t('home.categories.title')}
          lede={t('home.categories.lede')}
          tone="dark"
        />

        <div className="cat">
          {/* Featured / hero category */}
          <Reveal className="cat-hero">
            <div className="cat-hero__media">
              {leadOf(featured) ? (
                <img src={leadOf(featured).mainImage} alt="" loading="lazy" decoding="async" />
              ) : (
                <div className="cat-hero__media-placeholder" aria-hidden="true" />
              )}
            </div>
            <div className="cat-hero__content">
              <span className="cat-item__num">A · 01</span>
              <h3 className="cat-hero__title">{t(featured.labelKey)}</h3>
              <p className="cat-hero__text">{t(featured.descriptionKey)}</p>
              <Link to={`/products?category=${featured.id}`} className="cat-hero__link">
                {t('home.categories.heroCta')}
                <Icon name="arrow" size={18} />
              </Link>
            </div>
          </Reveal>

          {/* 4-up grid of text + image blocks */}
          {rest.length > 0 && (
            <ul className="cat-grid">
              {rest.map((cat, i) => {
                const lead = leadOf(cat);
                return (
                  <Reveal as="li" key={cat.id} className="cat-item" delay={i * 60}>
                    <Link to={`/products?category=${cat.id}`} className="cat-item">
                      <div className="cat-item__media">
                        {lead ? (
                          <img src={lead.mainImage} alt="" loading="lazy" decoding="async" />
                        ) : (
                          <div className="cat-hero__media-placeholder" aria-hidden="true" />
                        )}
                      </div>
                      <span className="cat-item__num">{String(i + 2).padStart(2, '0')}</span>
                      <h4 className="cat-item__title">{t(cat.labelKey)}</h4>
                      <p className="cat-item__body">{t(cat.descriptionKey)}</p>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          )}

          <div className="cat-actions">
            <Button to="/products" variant="outline" size="md" iconRight="arrow">
              {t('home.categories.cta')}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}

ProductCategories.propTypes = {
  categories: PropTypes.array.isRequired,
  products: PropTypes.array.isRequired,
};
