import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import SectionHeader from '../components/editorial/SectionHeader.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import products, { getProductsByCategory } from '../data/products.js';
import categories from '../data/categories.js';
import './ProductsPage.css';

const STATUSES = [
  { id: '', key: 'products.filters.allStatuses' },
  { id: 'available', key: 'status.available' },
  { id: 'coming-soon', key: 'status.comingSoon' },
];

export default function ProductsPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || '';

  const items = useMemo(() => {
    let list = products;
    if (category) list = getProductsByCategory(category);
    if (status) list = list.filter((p) => p.status === status);
    return list;
  }, [category, status]);

  function setQuery(next) {
    const p = new URLSearchParams(searchParams);
    if (next.category !== undefined) {
      if (next.category === '') p.delete('category');
      else p.set('category', next.category);
    }
    if (next.status !== undefined) {
      if (next.status === '') p.delete('status');
      else p.set('status', next.status);
    }
    setSearchParams(p, { replace: true });
  }

  const visibleLabel = category
    ? categories.find((c) => c.id === category)
      ? t(categories.find((c) => c.id === category).labelKey)
      : t('products.pageTitle')
    : t('products.pageTitle');

  const featured = items[0];
  const rest = items.slice(1);

  return (
    <>
      <PageHero
        sequence="02"
        tone="light"
        eyebrow={t('sections.catalog')}
        title={t('products.pageTitle')}
        lede={t('products.pageLede')}
      />

      <Section tone="light" contained={false} className="products-page__layout">
        <Container>
          <SectionHeader
            number="02"
            eyebrow={visibleLabel}
            title={t('products.pageTitle')}
            tone="dark"
          />

          <div className="products-page__filters" role="group" aria-label={t('products.filters.category')}>
            <div className="filter-group">
              <span className="filter-group__label" id="cat-filter-label">
                {t('products.filters.category')}
              </span>
              <div
                className="filter-chips"
                role="radiogroup"
                aria-labelledby="cat-filter-label"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={!category}
                  className={`filter-chip ${!category ? 'is-active' : ''}`}
                  onClick={() => setQuery({ category: '' })}
                >
                  {t('products.filters.allCategories')}
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={category === c.id}
                    className={`filter-chip ${category === c.id ? 'is-active' : ''}`}
                    onClick={() => setQuery({ category: c.id })}
                  >
                    {t(c.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-group__label" id="status-filter-label">
                {t('products.filters.status')}
              </span>
              <div
                className="filter-chips"
                role="radiogroup"
                aria-labelledby="status-filter-label"
              >
                {STATUSES.map((s) => (
                  <button
                    key={s.id || 'all'}
                    type="button"
                    role="radio"
                    aria-checked={status === s.id}
                    className={`filter-chip ${status === s.id ? 'is-active' : ''}`}
                    onClick={() => setQuery({ status: s.id })}
                  >
                    {t(s.key)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="filter-meta">
            <span className="filter-meta__count">{String(items.length).padStart(2, '0')}</span>
            <span>{t('products.pageTitle')}</span>
          </div>

          {items.length === 0 ? (
            <p className="products-page__empty">{t('products.empty')}</p>
          ) : (
            <>
              {featured && (
                <div className="products-page__featured">
                  <ProductCard
                    product={featured}
                    variant="featured"
                    index={0}
                  />
                  <div className="filter-meta" aria-hidden="true">
                    <span className="filter-meta__count">/01</span>
                    <span>{t('home.categories.heroCta')}</span>
                  </div>
                </div>
              )}

              <div className="products-page__grid">
                {rest.map((p, i) => (
                  <ProductCard key={p.slug} product={p} index={i + 1} />
                ))}
              </div>
            </>
          )}
        </Container>
      </Section>
    </>
  );
}
