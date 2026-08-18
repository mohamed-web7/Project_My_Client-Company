/**
 * Navigation structure. Drives the desktop header, the mobile drawer and the
 * mobile bottom nav. Order matters.
 *
 * `bottom` follows the brief's destinations (§13): Home · Products ·
 * Applications · About · Contact. Every entry maps to a real route — there is
 * no "More" pseudo-destination, which previously pointed at /about and made
 * the active state lie.
 */

const nav = {
  primary: [
    { id: 'home',         labelKey: 'nav.home',         to: '/' },
    { id: 'about',        labelKey: 'nav.about',        to: '/about' },
    { id: 'products',     labelKey: 'nav.products',     to: '/products' },
    { id: 'applications', labelKey: 'nav.applications', to: '/applications' },
    { id: 'service',      labelKey: 'nav.service',      to: '/service-support' },
    { id: 'quality',      labelKey: 'nav.quality',      to: '/quality-control' },
    { id: 'contact',      labelKey: 'nav.contact',      to: '/contact' },
  ],

  bottom: [
    { id: 'home',         labelKey: 'nav.home',            to: '/' },
    { id: 'products',     labelKey: 'nav.products',        to: '/products' },
    { id: 'applications', labelKey: 'nav.applicationsTab', to: '/applications' },
    { id: 'about',        labelKey: 'nav.aboutTab',        to: '/about' },
    { id: 'contact',      labelKey: 'nav.contactTab',      to: '/contact' },
  ],
};

export default nav;
