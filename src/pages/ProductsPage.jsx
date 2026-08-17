import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import products, { getProductsByCategory } from '../data/products.js';
import categories from '../data/categories.js';
import './ProductsPage.css';

const STATUSES = [
  { id: '', value: 'all' },
  { id: 'available', value: 'available' },
  { id: 'coming-soon', value: 'coming-soon' },
];

export default function ProductsPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || '';

  // Sync incoming ?category=... query on Home / Categories tap.
  useEffect(() => {
    // no-op — reading from searchParams is reactive
  }, [searchParams]);

  const items = useMemo(() => {
    let list = products;
    if (category) list = getProductsByCategory(category);
    if (status) list = list.filter((p) => p.status === status);
    return list;
  }, [category, status]);

  function setQuery(next) {
    const p = new URLSearchParams(searchParams);
    if (next.category === undefined) {
      // remove key
    } else if (next.category === '') {
      p.delete('category');
    } else {
      p.set('category', next.category);
    }
    if (next.status === undefined) {
      // skip
    } else if (next.status === '') {
      p.delete('status');
    } else {
      p.set('status', next.status);
    }
    setSearchParams(p, { replace: true });
  }

  return (
    <>
      <PageHero
        eyebrow={t('common.products')}
        title={t('products.pageTitle')}
        lede={t('products.pageLede')}
      />
      <Section tone="default" contained={false} className="products-page__layout">
        <Container>
          <div className="products-page__filters" role="group" aria-label="Product filters">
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
                    {s.id ? t(`status.${s.id}`) : t('products.filters.allStatuses')}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {items.length === 0 ? (
            <p className="products-page__empty">{t('products.empty')}</p>
          ) : (
            <div className="products-page__grid">
              {items.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
