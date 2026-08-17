/**
 * Top-level navigation structure. Drives the desktop header, the mobile
 * drawer, and the mobile bottom nav. Order matters.
 */

const nav = {
  primary: [
    { id: 'home',        labelKey: 'nav.home',        to: '/' },
    { id: 'about',       labelKey: 'nav.about',       to: '/about' },
    { id: 'products',    labelKey: 'nav.products',    to: '/products' },
    { id: 'applications',labelKey: 'nav.applications',to: '/applications' },
    { id: 'service',     labelKey: 'nav.service',     to: '/service-support' },
    { id: 'quality',     labelKey: 'nav.quality',     to: '/quality-control' },
    { id: 'contact',     labelKey: 'nav.contact',     to: '/contact' },
  ],
  bottom: [
    { id: 'home',     labelKey: 'nav.home',     to: '/' },
    { id: 'products', labelKey: 'nav.products', to: '/products' },
    { id: 'applications', labelKey: 'nav.applications', to: '/applications' },
    { id: 'contact',  labelKey: 'nav.contact',  to: '/contact' },
    { id: 'more',     labelKey: 'nav.more',     to: '/about' },
  ],
};

export default nav;
