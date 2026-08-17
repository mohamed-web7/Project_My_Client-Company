/**
 * Translation key namespace map.
 *
 * Adding a new key? Pick a namespace and stick to it:
 *
 *   common.*          Shared buttons, labels, status (requestQuote, learnMore, comingSoon, loading, error, search)
 *   nav.*             Top + bottom navigation items (home, aboutUs, products, ...)
 *   home.*            Home page sections
 *   about.*           About page
 *   products.*        Products page + filters
 *   products.<slug>.* Per-product content (name, shortDescription, longDescription, alt.*, features.*, specs.*)
 *   applications.*    Applications / use-cases (page + ids referenced by products.applicationIds)
 *   service.*         Service & Support page
 *   quality.*         Quality Control page
 *   contact.*         Contact page
 *   forms.*           Quote form labels, placeholders, validation
 *   footer.*          Footer
 *   errors.*          Error pages
 *   legal.*           Privacy / legal copy
 *   meta.*            Page titles and SEO descriptions
 *   specs.*           GLOBAL spec LABELS (Material, Thickness, ...). Values live in products.<slug>.specs.*
 *   variants.*        Colorway / option names (colorBlack, colorBlue, ...)
 *   status.*          Product availability labels
 *   categories.*      Category labels and descriptions (used by filter + home)
 */
export const NAMESPACES = [
  'common', 'nav', 'home', 'about', 'products', 'applications', 'service',
  'quality', 'contact', 'forms', 'footer', 'errors', 'legal', 'meta',
  'specs', 'variants', 'status', 'categories',
];
