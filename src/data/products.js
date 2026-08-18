/**
 * ============================================================================
 * PRODUCT DATA
 * ============================================================================
 *
 * Two hard rules:
 *
 * 1. Every user-visible string is a translation key. No literal copy here.
 * 2. No image paths here. Imagery is resolved from `assets.js`, which globs
 *    the real folders on disk. A product's images are therefore always the
 *    images that exist — a folder rename or a new variant photo needs no edit
 *    in this file, and a typo can't produce a blank slot in the UI.
 *
 * Image roles per product (see assets.js):
 *   main      → `main.*` at the product folder root  (card + gallery lead)
 *   variants  → `varient/` | `varients/`             (gallery)
 *   details   → `details/` | `deatails/`             (technical figure grid)
 */

import { productAssets, detailTitleKey } from './assets.js';

/**
 * Declarative product definitions. Imagery is attached by `hydrate()` below.
 */
const definitions = [
  {
    slug: 'gym-rubber-floor-mat',
    code: 'FY-GRM',
    category: 'gym-fitness',
    status: 'available',
    i18n: 'products_gymFloorMat',
    variants: [
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue', nameKey: 'variants.colorBlue', swatch: '#1677B8' },
      { id: 'grey', nameKey: 'variants.colorGrey', swatch: '#7B8A9A' },
      { id: 'red', nameKey: 'variants.colorRed', swatch: '#D64545' },
    ],
    applicationIds: ['gym', 'sports'],
    relatedSlugs: ['gym-foam-rubber-floor-mat', 'puzzle-rubber-mat', 'imitation-wood-grain-floor-tile'],
  },
  {
    slug: 'gym-foam-rubber-floor-mat',
    code: 'FY-GFM',
    category: 'gym-fitness',
    status: 'available',
    i18n: 'products_gymFoamMat',
    variants: [
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue', nameKey: 'variants.colorBlue', swatch: '#1677B8' },
      { id: 'grey', nameKey: 'variants.colorGrey', swatch: '#7B8A9A' },
      { id: 'red', nameKey: 'variants.colorRed', swatch: '#D64545' },
    ],
    applicationIds: ['gym'],
    relatedSlugs: ['gym-rubber-floor-mat', 'puzzle-rubber-mat'],
  },
  {
    slug: 'imitation-wood-grain-floor-tile',
    code: 'FY-IWG',
    category: 'gym-fitness',
    status: 'available',
    i18n: 'products_imitationWood',
    variants: [
      { id: 'oak', nameKey: 'variants.colorYellow', swatch: '#C8A45D' },
      { id: 'walnut', nameKey: 'variants.colorRed', swatch: '#6B3A1B' },
      { id: 'grey', nameKey: 'variants.colorGrey', swatch: '#8B8478' },
    ],
    applicationIds: ['gym', 'industrial'],
    relatedSlugs: ['gym-rubber-floor-mat', 'starry-sky-rubber-floor-mat'],
  },
  {
    slug: 'starry-sky-rubber-floor-mat',
    code: 'FY-SSM',
    category: 'gym-fitness',
    status: 'available',
    i18n: 'products_starrySky',
    variants: [
      { id: 'blue', nameKey: 'variants.colorBlue', swatch: '#1677B8' },
      { id: 'grey', nameKey: 'variants.colorGrey', swatch: '#7B8A9A' },
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'green', nameKey: 'variants.colorGreen', swatch: '#1F8A3B' },
      { id: 'red', nameKey: 'variants.colorRed', swatch: '#D64545' },
    ],
    applicationIds: ['gym'],
    relatedSlugs: ['gym-rubber-floor-mat', 'imitation-wood-grain-floor-tile'],
  },
  {
    slug: 'puzzle-rubber-mat',
    code: 'FY-PZM',
    category: 'gym-fitness',
    status: 'available',
    i18n: 'products_puzzleMat',
    variants: [
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue', nameKey: 'variants.colorBlue', swatch: '#1677B8' },
      { id: 'red', nameKey: 'variants.colorRed', swatch: '#D64545' },
      { id: 'grey', nameKey: 'variants.colorGrey', swatch: '#7B8A9A' },
    ],
    applicationIds: ['gym'],
    relatedSlugs: ['gym-foam-rubber-floor-mat', 'gym-rubber-floor-mat'],
  },
  {
    slug: 'sound-proof-rubber-rolls',
    code: 'FY-SPR',
    category: 'flooring-systems',
    status: 'available',
    i18n: 'products_soundProofRolls',
    variants: [
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
      { id: 'blue', nameKey: 'variants.colorBlue', swatch: '#1677B8' },
      { id: 'grey', nameKey: 'variants.colorGrey', swatch: '#7B8A9A' },
    ],
    applicationIds: ['acoustic', 'gym', 'industrial'],
    relatedSlugs: ['gym-rubber-floor-mat', 'imitation-wood-grain-floor-tile'],
  },
  {
    slug: 'playground-rubber-floor-mat',
    code: 'FY-PGM',
    category: 'playground',
    status: 'available',
    i18n: 'products_playground',
    variants: [
      { id: 'red', nameKey: 'variants.colorRed', swatch: '#D64545' },
      { id: 'green', nameKey: 'variants.colorGreen', swatch: '#1F8A3B' },
      { id: 'blue', nameKey: 'variants.colorBlue', swatch: '#1677B8' },
      { id: 'yellow', nameKey: 'variants.colorYellow', swatch: '#E8B500' },
      { id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' },
    ],
    applicationIds: ['playground'],
    relatedSlugs: ['epdm-rubber-granules', 'puzzle-rubber-mat'],
  },
  {
    slug: 'shooting-range-rubber-mat',
    code: 'FY-SRM',
    category: 'sports',
    status: 'available',
    i18n: 'products_shootingRange',
    variants: [{ id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' }],
    applicationIds: ['sports', 'industrial'],
    relatedSlugs: ['gym-rubber-floor-mat', 'artificial-turf-rubber-mat'],
  },
  {
    slug: 'artificial-turf-rubber-mat',
    code: 'FY-ATM',
    category: 'flooring-systems',
    status: 'available',
    i18n: 'products_artificialTurf',
    variants: [{ id: 'black', nameKey: 'variants.colorBlack', swatch: '#1A1A1A' }],
    applicationIds: ['landscaping', 'sports'],
    relatedSlugs: ['epdm-rubber-granules', 'shooting-range-rubber-mat'],
  },
  {
    slug: 'epdm-rubber-granules',
    code: 'FY-EPG',
    category: 'flooring-systems',
    status: 'available',
    i18n: 'products_epdmGranules',
    variants: [
      { id: 'red', nameKey: 'variants.colorRed', swatch: '#D64545' },
      { id: 'green', nameKey: 'variants.colorGreen', swatch: '#1F8A3B' },
      { id: 'blue', nameKey: 'variants.colorBlue', swatch: '#1677B8' },
      { id: 'yellow', nameKey: 'variants.colorYellow', swatch: '#E8B500' },
      { id: 'grey', nameKey: 'variants.colorGrey', swatch: '#7B8A9A' },
    ],
    applicationIds: ['sports', 'playground', 'landscaping'],
    relatedSlugs: ['artificial-turf-rubber-mat', 'playground-rubber-floor-mat'],
  },
];

/** The eight global spec rows every product declares, in display order. */
const SPEC_ROWS = [
  'material',
  'thickness',
  'dimensions',
  'density',
  'hardness',
  'tensile',
  'fireRating',
  'application',
];

/** How many `features.N` keys each product block provides. */
const FEATURE_COUNT = 5;

/**
 * Expand a definition into the shape components consume: translation keys
 * derived from the `i18n` namespace, imagery resolved from disk.
 */
function hydrate(def) {
  const ns = def.i18n;
  const assets = productAssets(def.slug);

  // Gallery = main image first, then every variant shot. When a product has no
  // variant folder we fall back to its detail shots so the gallery still offers
  // more than one view instead of rendering a lone image with dead thumbnails.
  const galleryUrls = assets.variants.length ? assets.variants : assets.details;
  const galleryFiles = assets.variants.length ? assets.variantFiles : assets.detailFiles;

  const gallery = galleryUrls.map((src, i) => ({
    src,
    // Existing translation blocks define alt.variant1 … alt.variant5. Beyond
    // that (or when a product has no variant alts) fall back to the main alt,
    // which is always present — never to an empty string.
    altKey: i < 5 ? `${ns}.alt.variant${i + 1}` : `${ns}.alt.main`,
    file: galleryFiles[i],
  }));

  const details = assets.details.map((image, i) => ({
    image,
    titleKey: detailTitleKey(assets.detailFiles[i]) || `${ns}.name`,
    file: assets.detailFiles[i],
  }));

  return {
    slug: def.slug,
    code: def.code,
    category: def.category,
    status: def.status,

    nameKey: `${ns}.name`,
    shortDescriptionKey: `${ns}.shortDescription`,
    longDescriptionKey: `${ns}.longDescription`,
    metaDescriptionKey: `${ns}.metaDescription`,

    mainImage: assets.main,
    mainImageAltKey: `${ns}.alt.main`,
    gallery,
    details,

    variants: def.variants,
    specifications: SPEC_ROWS.map((row) => ({
      labelKey: `specs.${row}`,
      valueKey: `${ns}.specs.${row}`,
    })),
    features: Array.from({ length: FEATURE_COUNT }, (_, i) => `${ns}.features.${i}`),

    applicationIds: def.applicationIds,
    relatedSlugs: def.relatedSlugs,
    pdfUrl: null,
  };
}

const products = definitions.map(hydrate);

export default products;

/* ------------------------------------------------------------------ */
/* Selectors                                                           */
/* ------------------------------------------------------------------ */

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug) || null;
}

export function getProductsByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return products;
  return products.filter((p) => p.category === categoryId);
}

/**
 * Related products for a detail page. Falls back to same-category siblings and
 * then to any other product, so the rail is never rendered with fewer items
 * than the layout expects.
 */
export function getRelatedProducts(slug, max = 3) {
  const p = getProductBySlug(slug);
  if (!p) return [];

  const picked = [];
  const seen = new Set([slug]);

  const push = (candidate) => {
    if (!candidate || seen.has(candidate.slug) || picked.length >= max) return;
    seen.add(candidate.slug);
    picked.push(candidate);
  };

  (p.relatedSlugs || []).forEach((s) => push(getProductBySlug(s)));
  products.filter((c) => c.category === p.category).forEach(push);
  products.forEach(push);

  return picked.slice(0, max);
}

export function getProductSlugs() {
  return products.map((p) => p.slug);
}

/** Products with imagery, newest-relevant first. Used by home + related rails. */
export function getFeaturedProducts(max = 6) {
  return products.filter((p) => p.status === 'available' && p.mainImage).slice(0, max);
}

/**
 * Full-text-ish search across localised name + description. The caller passes
 * its own `t` so this stays language-agnostic and testable.
 *
 * @param {string} query
 * @param {(key: string) => string} t
 */
export function searchProducts(query, t) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return products;
  return products.filter((p) => {
    const haystack = [
      t(p.nameKey),
      t(p.shortDescriptionKey),
      p.code,
      p.slug.replace(/-/g, ' '),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
