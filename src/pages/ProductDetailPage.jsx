/**
 * <ProductDetailPage>
 * B2B technical dossier — large gallery + numbered spec dossier on right,
 * features with numbered list, applications chips, related products.
 */
import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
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
import PageHero from '../components/layout/PageHero.jsx';
import categories from '../data/categories.js';
import applications from '../data/applications.js';
import { getProductBySlug, getRelatedProducts } from '../data/products.js';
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
    <>
      <PageHero
        sequence="02"
        tone="minimal"
        size="compact"
        eyebrow={t('sections.detail')}
        title={t(product.nameKey)}
        lede={t(product.shortDescriptionKey)}
      />

      <div className="product-detail-page">
        <Container>
          <Link to="/products" className="pd-back">
            <Icon name="chevron" size={18} className="pd-back__chev icon-chevron" />
            <span>{t('common.backToProducts')}</span>
          </Link>

          <Reveal className="pd-summary">
            <div className="pd-summary__meta">
              <span className="pd-summary__cat">{category ? t(category.labelKey) : ''}</span>
              <span className="pd-summary__sep" aria-hidden="true" />
              <ProductStatus status={product.status} />
            </div>
            <h1 className="pd-summary__title">{t(product.nameKey)}</h1>
            <p className="pd-summary__lede">{t(product.longDescriptionKey)}</p>
          </Reveal>

          <div className="pd-layout">
            <Reveal className="pd-layout__media">
              <ProductGallery
                mainImage={product.mainImage}
                mainImageAlt={t(product.mainImageAltKey)}
                mainAltKey={product.mainImageAltKey}
                gallery={product.gallery}
              />
            </Reveal>

            <aside className="pd-dossier" aria-label={t('common.specifications')}>
              {product.variants?.length > 0 && (
                <ProductVariants
                  variants={product.variants}
                  selectedId={variantId}
                  onChange={setVariantId}
                />
              )}

              <div className="pd-dossier__docket">
                <div className="pd-dossier__header">
                  <span className="edn">/ Dossier</span>
                  <h2 className="pd-dossier__title">{t('common.specifications')}</h2>
                </div>
                <ProductSpecs specifications={product.specifications} />
              </div>

              <div className="pd-dossier__cta">
                <Button to="#request" variant="primary" size="lg" fullWidth iconRight="arrow">
                  {t('products.requestQuoteFor')}
                </Button>
                <a href="#request" className="pd-dossier__cta-secondary">
                  {t('common.discussProject')}
                </a>
              </div>
            </aside>
          </div>

          <div className="pd-block">
            <div className="pd-block__head">
              <span className="edn">02 — {t('common.features')}</span>
              <h2 className="pd-block__title">{t('common.features')}</h2>
            </div>
            <ol className="pd-features">
              {product.features.map((featureKey, i) => (
                <li key={i} className="pd-features__item">
                  <span className="pd-features__num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pd-features__text">{t(featureKey)}</span>
                </li>
              ))}
            </ol>
          </div>

          {productApps.length > 0 && (
            <div className="pd-block">
              <div className="pd-block__head">
                <span className="edn">03 — {t('common.applications')}</span>
                <h2 className="pd-block__title">{t('common.applications')}</h2>
              </div>
              <div className="pd-apps">
                {productApps.map((a) => (
                  <Link
                    key={a.id}
                    to={`/applications?app=${a.id}`}
                    className="pd-app-chip"
                  >
                    <span>{t(a.titleKey)}</span>
                    <Icon name="arrow" size={16} />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {product.details?.length > 0 && (
            <div className="pd-block pd-block--figures">
              <div className="pd-block__head">
                <span className="edn">04 — {t('common.gallery')}</span>
                <h2 className="pd-block__title">{t('common.gallery')}</h2>
              </div>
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

          <div className="pd-block pd-quote" id="request">
            <div className="pd-block__head">
              <span className="edn">05 — {t('common.requestQuote')}</span>
              <h2 className="pd-block__title">{t('products.requestQuoteFor')}</h2>
            </div>
            <p className="pd-quote__lede">{t('products.detail.quoteLede')}</p>
            <QuoteForm defaultProductSlug={product.slug} variant="standard" />
          </div>

          {related.length > 0 && (
            <div className="pd-block">
              <div className="pd-block__head">
                <span className="edn">06 — {t('common.relatedProducts')}</span>
                <h2 className="pd-block__title">{t('common.relatedProducts')}</h2>
              </div>
              <div className="pd-related-grid">
                {related.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </div>
    </>
  );
}
