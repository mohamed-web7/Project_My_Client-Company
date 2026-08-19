/**
 * ============================================================================
 * CENTRAL ASSET REGISTRY — the single place where files on disk become URLs.
 * ============================================================================
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * Assets live at the repository root (`/assets/images/...`), NOT in `/public`.
 * That means a bare string like `'assets/images/Products/x/main.jpg'` is not a
 * URL the browser can resolve and not a file Vite copies into `dist/`. Any
 * component using such a string renders a broken image in dev AND ships a
 * build with the file missing entirely.
 *
 * Everything here goes through a real ESM import (or `import.meta.glob`, which
 * is the same thing in bulk), so Vite fingerprints each file, emits it to
 * `dist/assets/`, and hands back a URL that works from any route depth.
 *
 * RULE: no component, page, data file or translation file may contain an image
 * path as a string literal. Import from here instead.
 *
 * PRODUCT IMAGERY IS DISCOVERED, NOT DECLARED
 * -------------------------------------------
 * The on-disk product folders are inconsistent — some spell the variant folder
 * `varient`, some `varients`; one spells the detail folder `deatails`. Rather
 * than transcribe those typos into the data layer (where they silently rot),
 * we glob the tree and normalise. Adding, renaming or removing a product image
 * on disk needs no code change, and a mapping can never desync from reality.
 */

/* ------------------------------------------------------------------ */
/* Company / editorial imagery — curated, so imported explicitly.      */
/* ------------------------------------------------------------------ */

import companyLogo from '../../assets/images/Origin/company-logo.png';

import originAerial from '../../assets/images/Origin/company-aerial-view.webp';
import originEntrance from '../../assets/images/Origin/company-entrance.webp';
import originInterior from '../../assets/images/Origin/company-interior.webp';
import originGymShowroom from '../../assets/images/Origin/gym-showroom.webp';
import originLab from '../../assets/images/Origin/origin-quality-control-lab.webp';
import originPlayground from '../../assets/images/Origin/playground-rubber-mat.webp';
import originInstallation from '../../assets/images/Origin/rubber-mat-installation.webp';

import aiFacility from '../../assets/images/ai/company-facility-exterior.webp';
import aiFactoryFloor from '../../assets/images/ai/factory-floor-installation.webp';
import aiHero from '../../assets/images/ai/hero-factory-production.webp';
import aiGymFloor from '../../assets/images/ai/industrial-gym-floor.webp';
import aiConsultation from '../../assets/images/ai/product-consultation.webp';
import aiTesting from '../../assets/images/ai/product-testing.webp';
import aiProductionLine from '../../assets/images/ai/production-line-mats.webp';
import aiLab from '../../assets/images/ai/quality-control-lab.webp';
import aiRubberCloseup from '../../assets/images/ai/rubber-mat-closeup.webp';
import aiRubberRolls from '../../assets/images/ai/rubber-rolls-production.webp';
import aiWarehouse from '../../assets/images/ai/warehouse-rubber-products.webp';

/** Brand mark, owned by the company. Never substitute a generated logo. */
export const logo = companyLogo;

/**
 * Named editorial imagery. Semantic names describe *what the photo shows* so
 * a caller picks an image for its content, not for its filename.
 */
export const img = {
  // Real company photography (Origin) — preferred wherever a real place,
  // room or installation is being shown.
  companyAerial: originAerial,
  companyEntrance: originEntrance,
  companyInterior: originInterior,
  gymShowroom: originGymShowroom,
  qualityLab: originLab,
  playgroundInstall: originPlayground,
  matInstallation: originInstallation,

  // Supporting industrial imagery.
  facilityExterior: aiFacility,
  factoryFloor: aiFactoryFloor,
  heroProduction: aiHero,
  gymFloor: aiGymFloor,
  consultation: aiConsultation,
  labTesting: aiTesting,
  productionLine: aiProductionLine,
  labInterior: aiLab,
  rubberCloseup: aiRubberCloseup,
  rubberRolls: aiRubberRolls,
  warehouse: aiWarehouse,
};

/* ------------------------------------------------------------------ */
/* Product imagery — globbed from disk.                                */
/* ------------------------------------------------------------------ */

const PRODUCT_FILES = import.meta.glob(
  '../../assets/images/Products/**/*.{jpg,jpeg,png,webp}',
  { eager: true, query: '?url', import: 'default' },
);

/** Folder names that hold colour/finish variants, across all known spellings. */
const VARIANT_DIRS = new Set(['varient', 'varients', 'variant', 'variants']);

/** Folder names that hold technical detail shots, across all known spellings. */
const DETAIL_DIRS = new Set(['details', 'deatails', 'detail']);

/**
 * Natural sort so `tfg_02` … `tfg_10` order correctly instead of
 * lexicographically (`_10` before `_2`).
 */
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

/**
 * Build the per-slug image index once at module load.
 * @returns {Record<string, {main: string|null, variants: string[], details: string[]}>}
 */
function indexProductFiles() {
  const index = {};

  for (const [path, url] of Object.entries(PRODUCT_FILES)) {
    // '../../assets/images/Products/<slug>/[<dir>/]<file>'
    const parts = path.split('/');
    const productsAt = parts.lastIndexOf('Products');
    if (productsAt === -1) continue;

    const slug = parts[productsAt + 1];
    const tail = parts.slice(productsAt + 2); // [file] or [dir, file]
    if (!slug || tail.length === 0) continue;

    const file = tail[tail.length - 1];
    const dir = tail.length > 1 ? tail[tail.length - 2].toLowerCase() : '';
    const stem = file.replace(/\.[^.]+$/, '').toLowerCase();

    const entry = (index[slug] ||= { main: null, variants: [], details: [] });

    if (!dir && stem === 'main') {
      entry.main = url;
    } else if (VARIANT_DIRS.has(dir)) {
      entry.variants.push({ url, file });
    } else if (DETAIL_DIRS.has(dir)) {
      entry.details.push({ url, file });
    } else if (!dir) {
      // A loose file at the product root that isn't `main` — treat as a variant
      // rather than dropping it silently.
      entry.variants.push({ url, file });
    }
  }

  // Stabilise ordering, then flatten to plain URL arrays.
  for (const entry of Object.values(index)) {
    entry.variants.sort((a, b) => collator.compare(a.file, b.file));
    entry.details.sort((a, b) => collator.compare(a.file, b.file));
    entry.variantFiles = entry.variants.map((v) => v.file);
    entry.detailFiles = entry.details.map((d) => d.file);
    entry.variants = entry.variants.map((v) => v.url);
    entry.details = entry.details.map((d) => d.url);
  }

  return index;
}

const PRODUCT_INDEX = indexProductFiles();

/**
 * Every image belonging to one product, normalised.
 *
 * @param {string} slug Product slug — must match the on-disk folder name.
 * @returns {{main: string|null, variants: string[], details: string[],
 *            variantFiles: string[], detailFiles: string[]}}
 */
export function productAssets(slug) {
  return (
    PRODUCT_INDEX[slug] || {
      main: null,
      variants: [],
      details: [],
      variantFiles: [],
      detailFiles: [],
    }
  );
}

/** Slugs that actually have a folder on disk. Used by the asset audit. */
export function productAssetSlugs() {
  return Object.keys(PRODUCT_INDEX);
}

/**
 * Detail-shot filenames carry their subject in the stem (`gym_fire_test.jpg`,
 * `rolls_install.jpg`). Map the stem to an existing `products.details.*`
 * translation key so captions stay localised without a hand-written table per
 * product. Unmatched files fall back to the product name, never to a raw
 * filename.
 */
const DETAIL_TITLE_KEYS = [
  [/structure|details$/, 'products.details.structure'],
  [/fire/, 'products.details.fireTest'],
  [/waterproof|blue/, 'products.details.waterproof'],
  [/shock/, 'products.details.shockAbsorption'],
  [/scene|display/, 'products.details.application'],
  [/parameter/, 'products.details.parameters'],
  [/buckle/, 'products.details.buckles'],
  [/color/, 'products.details.colors'],
  [/install|assembly/, 'products.details.install'],
  [/flex/, 'products.details.flexibility'],
  [/elastic/, 'products.details.elasticity'],
];

/**
 * @param {string} file Detail image filename, e.g. 'gym_fire_test.jpg'.
 * @returns {string|null} Translation key, or null when nothing matches.
 */
export function detailTitleKey(file) {
  const stem = String(file || '')
    .replace(/\.[^.]+$/, '')
    .toLowerCase();
  for (const [re, key] of DETAIL_TITLE_KEYS) {
    if (re.test(stem)) return key;
  }
  return null;
}

export default img;
