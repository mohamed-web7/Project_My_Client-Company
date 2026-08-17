import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import Button from '../components/ui/Button.jsx';
import ProductGallery from '../components/product/ProductGallery.jsx';
import ProductStatus from '../components/product/ProductStatus.jsx';
import ProductSpecs from '../components/product/ProductSpecs.jsx';
import ProductVariants from '../components/product/ProductVariants.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import QuoteForm from '../components/forms/QuoteForm.jsx';
import categories from '../data/categories.js';
import applications from '../data/applications.js';
import products, { getProductBySlug, getRelatedProducts } from '../data/products.js';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { t } = useLanguage();
  const product = getProductBySlug(slug);
  const [variantId, setVariantId] = useState(product?.variants?.[0]?.id);

  if (!product) return <Navigate to="/404" replace />;

  const category = categories.find((c) => c.id === product.category);
  const productApps = applications.filter((a) => product.applicationIds.includes(a.id));
  const related = getRelatedProducts(product.slug);

  return (
    <Section tone="default" size="lg" className="product-detail-page">
      <Container>
        <Link to="/products" className="pd-back">
          <Icon name="chevron" size={18} className="icon-chevron icon-flip-on-rtl" />
          <span>{t('common.backToProducts')}</span>
        </Link>

        <Reveal className="pd-summary">
          {category && <span className="pd-category-tag">{t(category.labelKey)}</span>}
          <h1 className="pd-title">{t(product.nameKey)}</h1>
          <p className="pd-summary__short">{t(product.shortDescriptionKey)}</p>
          <div><ProductStatus status={product.status} /></div>
        </Reveal>

        <div className="pd-layout">
          <ProductGallery
            mainImage={product.mainImage}
            mainImageAlt={t(product.mainImageAltKey)}
            mainAltKey={product.mainImageAltKey}
            gallery={product.gallery}
          />

          <aside className="pd-sidebar" aria-label={t('common.specifications')}>
            {product.variants?.length > 0 && (
              <ProductVariants
                variants={product.variants}
                selectedId={variantId}
                onChange={setVariantId}
              />
            )}
            <ProductSpecs specifications={product.specifications} />
            <div className="pd-sidebar__cta">
              <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                {t('products.requestQuoteFor')}
              </Button>
            </div>
          </aside>
        </div>

        <div className="pd-section">
          <h2 className="pd-section__heading">{t('common.features')}</h2>
          <div className="pd-sidebar__features">
            <ul className="pd-features-list">
              {product.features.map((featureKey, i) => (
                <li key={i}>
                  <Icon name="check" size={18} />
                  <span>{t(featureKey)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {productApps.length > 0 && (
          <div className="pd-section">
            <h2 className="pd-section__heading">{t('common.applications')}</h2>
            <div className="pd-apps">
              {productApps.map((a) => (
                <span key={a.id} className="pd-app-chip">{t(a.titleKey)}</span>
              ))}
            </div>
          </div>
        )}

        {product.details?.length > 0 && (
          <div className="pd-section">
            <h2 className="pd-section__heading">{t('common.gallery')}</h2>
            <div className="pd-details-grid">
              {product.details.map((d, i) => (
                <figure key={i} className="pd-detail">
                  <img src={d.image} alt={t(d.titleKey)} loading="lazy" decoding="async" />
                  <figcaption className="pd-detail__caption">{t(d.titleKey)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="pd-section" id="request">
          <h2 className="pd-section__heading">{t('products.requestQuoteFor')}</h2>
          <QuoteForm defaultProductSlug={product.slug} variant="standard" />
        </div>

        {related.length > 0 && (
          <div className="pd-section">
            <h2 className="pd-section__heading">{t('common.relatedProducts')}</h2>
            <div className="pd-related-grid">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
