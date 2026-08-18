import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

import { useLanguage } from '../../i18n/LanguageContext.jsx';
import categoryLabels from '../../data/categoryLabels.js';
import './ProductFilterSheet.css';

/**
 * <ProductFilterSheet>
 * Slide-up filter sheet for mobile / small viewports. Used by the catalog.
 * Focus-trap + ESC + restore-on-close. Closes cleanly on apply / clear.
 */
export default function ProductFilterSheet({
  open,
  onClose,
  categories,
  statuses,
  activeCategory,
  activeStatus,
  onApply,
  onClear,
}) {
  const { t } = useLanguage();
  const sheetRef = useRef(null);
  const firstRef = useRef(null);
  const localCat = useRef(activeCategory);
  const localStatus = useRef(activeStatus);

  // Sync local state when opening
  useEffect(() => {
    if (open) {
      localCat.current = activeCategory;
      localStatus.current = activeStatus;
    }
  }, [open, activeCategory, activeStatus]);

  // Scroll-lock while open
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.documentElement.className;
    document.documentElement.classList.add('is-scroll-locked');
    document.body.classList.add('is-scroll-locked');
    const id = window.setTimeout(() => firstRef.current?.focus(), 60);
    return () => {
      document.documentElement.className = prev;
      document.body.classList.remove('is-scroll-locked');
      window.clearTimeout(id);
    };
  }, [open]);

  // ESC + focus trap
  useEffect(() => {
    if (!open) return undefined;
    function onKey(e) {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      if (e.key === 'Tab' && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  function setCategory(v) {
    localCat.current = v;
    onApply({ category: v, status: localStatus.current });
  }
  function setStatus(v) {
    localStatus.current = v;
    onApply({ category: localCat.current, status: v });
  }

  return (
    <>
      <div
        className={`filter-sheet-scrim ${open ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        ref={sheetRef}
        id="filter-sheet"
        className={`filter-sheet ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t('products.filters.title')}
      >
        <div className="filter-sheet__head">
          <span className="filter-sheet__title">{t('products.filters.title')}</span>
          <button
            ref={firstRef}
            type="button"
            className="filter-sheet__close"
            onClick={onClose}
            aria-label={t('common.closeMenu')}
          >
            ×
          </button>
        </div>

        <div className="filter-sheet__body">
          <div className="filter-sheet__group">
            <h3 className="filter-sheet__h3">{t('products.filters.category')}</h3>
            <ul className="filter-sheet__list">
              <li>
                <button
                  type="button"
                  className={`filter-sheet__item ${!activeCategory ? 'is-active' : ''}`}
                  onClick={() => setCategory('')}
                >
                  {t('products.filters.allCategories')}
                </button>
              </li>
              {categories.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={`filter-sheet__item ${activeCategory === c.id ? 'is-active' : ''}`}
                    onClick={() => setCategory(c.id)}
                  >
                    {t(categoryLabels[c.id] || c.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filter-sheet__group">
            <h3 className="filter-sheet__h3">{t('products.filters.status')}</h3>
            <ul className="filter-sheet__list">
              {statuses.map((s) => (
                <li key={s.id || 'all'}>
                  <button
                    type="button"
                    className={`filter-sheet__item ${activeStatus === s.id ? 'is-active' : ''}`}
                    onClick={() => setStatus(s.id)}
                  >
                    {t(s.key)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="filter-sheet__foot">
          <button type="button" className="filter-sheet__clear" onClick={onClear}>
            {t('products.filters.clear')}
          </button>
          <button type="button" className="filter-sheet__apply" onClick={onClose}>
            {t('products.filters.apply')}
          </button>
        </div>
      </div>
    </>
  );
}

ProductFilterSheet.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  categories: PropTypes.array.isRequired,
  statuses: PropTypes.array.isRequired,
  activeCategory: PropTypes.string,
  activeStatus: PropTypes.string,
  onApply: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
};
