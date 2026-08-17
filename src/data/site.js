/**
 * Site-level constants. All VALUES that affect rendering (URLs, emails,
 * phone numbers, addresses) live here. All VALUES that affect user-visible
 * text come from the translation files under src/i18n/translations/.
 *
 * Per project policy, this file contains NO fabricated numbers, years,
 * country counts, factory sizes, or capacity claims. Contact details are
 * placeholders and must be replaced before launch.
 */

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

  // The brand asset is owned by the company and lives in assets/images/Origin.
  logoPath: 'assets/images/Origin/company-logo.png',
};

export default site;
