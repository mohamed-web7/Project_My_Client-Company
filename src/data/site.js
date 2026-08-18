/**
 * Site-level constants. Values that affect rendering (URLs, emails, phone
 * numbers, addresses, assets) live here. Values that affect user-visible copy
 * live in src/i18n/translations/.
 *
 * Per project policy this file contains NO fabricated numbers, years, country
 * counts, factory sizes or capacity claims. Contact details below are
 * placeholders and must be replaced before launch.
 */

import { logo } from './assets.js';

const site = {
  name: 'FEIYU INDUSTRIE',
  legalName: 'FEIYU INDUSTRIE',

  // PLACEHOLDERS — replace with the real values before launch.
  contactEmail: 'info@feiyu-industrie.example',
  contactPhone: '+xx xxx xxx xxx',
  addressLines: [
    '[Address line 1 — replace before launch]',
    '[City, Country — replace before launch]',
  ],

  // Social links — null until the company provides real URLs.
  social: {
    linkedin: null,
    instagram: null,
    facebook: null,
    youtube: null,
  },

  defaultOgImage: '/og-image.jpg',
  themeColor: '#071522',

  /**
   * The company's own brand mark, resolved through the asset registry so Vite
   * fingerprints and emits it. Never replace this with a generated logo.
   */
  logo,
};

export default site;
