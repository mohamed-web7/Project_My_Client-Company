/**
 * <ProductsPage>
 * Premium catalog — the strongest page on the site. Editorial hero band,
 * category mosaic + filterable product grid.
 *
 * Structure:
 *   1. Editorial hero band (no giant blue block, no giant image)
 *   2. Category mosaic (browse by application)
 *   3. Refined result-bar + chip filters
 *   4. Product grid with premium cards
 *   5. Engineering-side conversion strip
 *
 * Mobile (<1024px) collapses chip filters into a bottom-sheet drawer.
 */
import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

import { useLanguage } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import Section from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import ProductCard from '../components/product/ProductCard.jsx';
import ProductFilterSheet from '../components/product/ProductFilterSheet.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import products, { getProductsByCategory } from '../data/products.js';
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

  function clearAll() {
    const p = new URLSearchParams(searchParams);
    p.delete('category');
    p.delete('status');
    setSearchParams(p, { replace: true });
  }

  const visibleCount = items.length;
  const totalCount = products.length;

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

      {/* Category mosaic — large editorial tiles */}
      <Section className="catalog-mosaic" tone="default">
        <Container>
          <header className="catalog-mosaic__head">
            <span className="edn">01 / Browse by application</span>
            <h2>{t('products.mosaic.title')}</h2>
            <p>{t('products.mosaic.lede')}</p>
          </header>
          <ul className="catalog-mosaic__grid">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 50} className={`catalog-mosaic__item catalog-mosaic__item--${i + 1}`}>
                <Link
                  to={`/products?category=${c.id}`}
                  className={`catalog-mosaic__tile ${category === c.id ? 'is-active' : ''}`}
                >
                  <span className="catalog-mosaic__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{t(categoryLabels[c.id] || c.labelKey)}</h3>
                  <p>{t(c.descriptionKey)}</p>
                  <span className="catalog-mosaic__arrow" aria-hidden="true">→</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Catalog */}
      <Section className="catalog" tone="surface">
        <Container>
          <header className="catalog__head">
            <div>
              <span className="edn">02 — {t('sections.catalog')}</span>
              <h2 className="catalog__title">{t('products.listTitle')}</h2>
            </div>
            <p className="catalog__lede">{t('products.listLede')}</p>
          </header>

          {/* Desktop filter row */}
          <div className="catalog__filters" role="group" aria-label={t('products.filters.title')}>
            <div className="filter-group">
              <span className="filter-group__label" id="cat-filter-label">
                {t('products.filters.category')}
              </span>
              <div className="filter-chips" role="radiogroup" aria-labelledby="cat-filter-label">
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
                    {t(categoryLabels[c.id] || c.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-group__label" id="status-filter-label">
                {t('products.filters.status')}
              </span>
              <div className="filter-chips" role="radiogroup" aria-labelledby="status-filter-label">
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

          {/* Result bar */}
          <div className="catalog__result-bar">
            <span className="catalog__count">
              <strong>{String(visibleCount).padStart(2, '0')}</strong>
              <span> / {t('products.countLabel')} {String(totalCount).padStart(2, '0')}</span>
            </span>
            {(category || status) && (
              <button
                type="button"
                className="catalog__clear"
                onClick={clearAll}
              >
                {t('products.filters.clear')}
              </button>
            )}
            <button
              type="button"
              className="catalog__filter-toggle"
              onClick={() => setFilterOpen(true)}
              aria-expanded={filterOpen}
              aria-controls="filter-sheet"
            >
              {t('products.filters.open')}
            </button>
          </div>

          {items.length === 0 ? (
            <p className="catalog__empty">{t('products.empty')}</p>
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
      </Section>

      {/* Engineering conversion strip */}
      <Section className="catalog-conversion" tone="default">
        <Container>
          <div className="catalog-conversion__inner">
            <div className="catalog-conversion__copy">
              <span className="edn">— Talk to engineering</span>
              <h2>{t('products.cta.title')}</h2>
              <p>{t('products.cta.body')}</p>
            </div>
            <div className="catalog-conversion__actions">
              <Button to="/contact" variant="primary" size="lg" iconRight="arrow">
                {t('common.requestQuote')}
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                {t('common.discussProject')}
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      <ProductFilterSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        categories={categories}
        statuses={STATUSES}
        activeCategory={category}
        activeStatus={status}
        onApply={(next) => {
          setQuery(next);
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