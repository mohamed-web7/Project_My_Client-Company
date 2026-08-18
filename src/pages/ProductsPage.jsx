/**
 * <ProductsPage>
 * Premium industrial catalog. Visitor reaches the grid quickly.
 *
 *   1. Compact editorial intro (no giant whitespace).
 *   2. Search + filter bar (desktop only — mobile opens a sheet).
 *   3. Result bar with active-filter chips.
 *   4. Product grid — 3 columns desktop, 2 tablet, 1 mobile.
 *   5. Engineering conversion strip.
 *
 * Mobile (<1024px) collapses the filter bar into a bottom-sheet drawer.
 */
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Container from '../components/layout/Container.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import ProductFilterSheet from '../components/product/ProductFilterSheet.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Icon from '../components/ui/Icon.jsx';
import products from '../data/products.js';
import categories from '../data/categories.js';
import categoryLabels from '../data/categoryLabels.js';
import './ProductsPage.css';

const STATUSES = [
  { id: '',            key: 'products.filters.allStatuses' },
  { id: 'available',   key: 'products.filters.availableOnly' },
  { id: 'coming-soon', key: 'status.comingSoon' },
];

export default function ProductsPage() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const [query, setQuery] = useState('');

  const category = searchParams.get('category') || '';
  const status = searchParams.get('status') || '';

  const items = useMemo(() => {
    let list = products;
    if (category) list = list.filter((p) => p.category === category);
    if (status) list = list.filter((p) => p.status === status);
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => {
        const name = t(p.nameKey).toLowerCase();
        const desc = t(p.shortDescriptionKey || '').toLowerCase();
        return name.includes(q) || desc.includes(q);
      });
    }
    return list;
  }, [category, status, query, t]);

  function setQuery_(next) {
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

  function clearAll() {
    const p = new URLSearchParams(searchParams);
    p.delete('category');
    p.delete('status');
    setSearchParams(p, { replace: true });
    setQuery('');
  }

  const visibleCount = items.length;
  const totalCount = products.length;
  const activeCategoryLabel =
    category ? t(categoryLabels[category] || 'products.filters.category') : '';
  const activeStatusLabel =
    status ? t(STATUSES.find((s) => s.id === status)?.key || 'products.filters.status') : '';

  return (
    <>
      <PageHero
        sequence="02"
        tone="minimal"
        size="compact"
        eyebrow={t('sections.catalog')}
        title={t('products.pageTitle')}
        lede={t('products.pageLede')}
      />

      {/* Catalog — compact intro, then filters, then grid */}
      <section className="catalog" aria-labelledby="catalog-title">
        <Container>
          <Reveal className="catalog__intro">
            <span className="edn">02 — {t('sections.catalog')}</span>
            <h2 className="catalog__title" id="catalog-title">
              {t('products.listTitle')}
            </h2>
            <p className="catalog__lede">{t('products.listLede')}</p>
          </Reveal>

          {/* Filter bar — search + segmented chips, hairline-bordered */}
          <div className="catalog__controls" role="group" aria-label={t('products.filters.title')}>
            <div className="control control--search">
              <label className="control__label" htmlFor="catalog-search">
                <Icon name="search" size={16} className="control__icon" />
                <span>{t('products.filters.search')}</span>
              </label>
              <div className="control__search">
                <Icon name="search" size={16} className="control__search-icon" aria-hidden="true" />
                <input
                  id="catalog-search"
                  type="search"
                  className="control__search-input"
                  placeholder={t('products.filters.searchPlaceholder')}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoComplete="off"
                />
                {query && (
                  <button
                    type="button"
                    className="control__search-clear"
                    onClick={() => setQuery('')}
                    aria-label={t('products.filters.clearSearch')}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            <div className="control">
              <span className="control__label" id="cat-filter-label">
                <Icon name="layers" size={16} className="control__icon" />
                <span>{t('products.filters.category')}</span>
              </span>
              <div className="control__chips" role="radiogroup" aria-labelledby="cat-filter-label">
                <button
                  type="button"
                  role="radio"
                  aria-checked={!category}
                  className={`chip ${!category ? 'is-active' : ''}`}
                  onClick={() => setQuery_({ category: '' })}
                >
                  <span className="chip__dot" aria-hidden="true" />
                  <span>{t('products.filters.allCategories')}</span>
                </button>
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={category === c.id}
                    className={`chip ${category === c.id ? 'is-active' : ''}`}
                    onClick={() => setQuery_({ category: c.id })}
                  >
                    <span className="chip__dot" aria-hidden="true" />
                    <span>{t(categoryLabels[c.id] || c.labelKey)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="control">
              <span className="control__label" id="status-filter-label">
                <Icon name="check" size={16} className="control__icon" />
                <span>{t('products.filters.status')}</span>
              </span>
              <div className="control__chips" role="radiogroup" aria-labelledby="status-filter-label">
                {STATUSES.map((s) => (
                  <button
                    key={s.id || 'all'}
                    type="button"
                    role="radio"
                    aria-checked={status === s.id}
                    className={`chip ${status === s.id ? 'is-active' : ''}`}
                    onClick={() => setQuery_({ status: s.id })}
                  >
                    <span className="chip__dot" aria-hidden="true" />
                    <span>{t(s.key)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result bar — count + active-filter chips + clear/mobile toggle */}
          <div className="catalog__result-bar">
            <span className="catalog__count">
              <strong>{String(visibleCount).padStart(2, '0')}</strong>
              <span className="catalog__count-of">
                {' / '}{t('products.countLabel')} {String(totalCount).padStart(2, '0')}
              </span>
            </span>

            <div className="catalog__active">
              {activeCategoryLabel && (
                <button
                  type="button"
                  className="active-chip"
                  onClick={() => setQuery_({ category: '' })}
                >
                  <Icon name="layers" size={14} />
                  <span>{activeCategoryLabel}</span>
                  <span className="active-chip__x" aria-hidden="true">×</span>
                </button>
              )}
              {activeStatusLabel && (
                <button
                  type="button"
                  className="active-chip"
                  onClick={() => setQuery_({ status: '' })}
                >
                  <Icon name="check" size={14} />
                  <span>{activeStatusLabel}</span>
                  <span className="active-chip__x" aria-hidden="true">×</span>
                </button>
              )}
              {query.trim() && (
                <button
                  type="button"
                  className="active-chip"
                  onClick={() => setQuery('')}
                >
                  <Icon name="search" size={14} />
                  <span>{query.trim()}</span>
                  <span className="active-chip__x" aria-hidden="true">×</span>
                </button>
              )}
              {(category || status || query) && (
                <button
                  type="button"
                  className="catalog__clear"
                  onClick={clearAll}
                >
                  {t('products.filters.clear')}
                </button>
              )}
            </div>

            <button
              type="button"
              className="catalog__filter-toggle"
              onClick={() => setFilterOpen(true)}
              aria-expanded={filterOpen}
              aria-controls="filter-sheet"
            >
              <Icon name="filter" size={16} />
              <span>{t('products.filters.open')}</span>
            </button>
          </div>

          {items.length === 0 ? (
            <div className="catalog__empty">
              <p className="catalog__empty-title">{t('products.noResultsTitle')}</p>
              <p className="catalog__empty-body">{t('products.noResultsBody')}</p>
              <button
                type="button"
                className="catalog__empty-clear"
                onClick={clearAll}
              >
                {t('products.filters.clear')}
              </button>
            </div>
          ) : (
            <ul className="catalog__grid">
              {items.map((p, i) => (
                <li key={p.slug} className="catalog__cell">
                  <ProductCard product={p} index={i} />
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>

      {/* Engineering conversion strip */}
      <section className="catalog-conversion" aria-labelledby="catalog-cta-title">
        <Container>
          <div className="catalog-conversion__inner">
            <div className="catalog-conversion__copy">
              <span className="edn">— {t('products.cta.eyebrow')}</span>
              <h2 id="catalog-cta-title">{t('products.cta.title')}</h2>
              <p>{t('products.cta.body')}</p>
            </div>
            <div className="catalog-conversion__actions">
              <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                {t('common.requestQuote')}
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                {t('common.discussProject')}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <ProductFilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        categories={categories}
        statuses={STATUSES}
        activeCategory={category}
        activeStatus={status}
        onApply={(next) => {
          setQuery_(next);
          setFilterOpen(false);
        }}
        onClear={() => {
          clearAll();
          setFilterOpen(false);
        }}
      />
    </>
  );
}
