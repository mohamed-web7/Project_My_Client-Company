import PropTypes from 'prop-types';

/**
 * Inline-SVG icon set. Single source of truth for every icon used in the app.
 * Capped set — do not add emoji or import other icon libraries.
 *
 * To add a new icon, add a new <symbol id="..."> entry and a name in ICONS.
 * Use 24x24 viewBox; the component scales to the requested size.
 */

const ICONS = {
  chevron: (
    <path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  /* Genuine left- and right-pointing chevrons for paired nav arrows.
     Per the rtl.css rule, direction-carrying glyphs are tagged .icon-dir
     so a single arrow rendered in an RTL layout mirrors on its own. The
     gallery's "previous" and "next" each use the glyph whose geometry
     matches their semantic direction in LTR, and the dir flag handles RTL. */
  'chevron-left': (
    <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  'chevron-right': (
    <path d="M10 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  'chevron-down': (
    <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  arrow: (
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  phone: (
    <path d="M5 4h3l2 5-2 1a11 11 0 005 5l1-2 5 2v3a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  mail: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </g>
  ),
  pin: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s-7-7.5-7-13a7 7 0 0114 0c0 5.5-7 13-7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </g>
  ),
  menu: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </g>
  ),
  close: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M6 6l12 12M18 6l-12 12" />
    </g>
  ),
  globe: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </g>
  ),
  check: (
    <path d="M5 12l5 5 9-11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  ),
  factory: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21V11l5 3V11l5 3V11l5 3V5h3v16z" />
      <path d="M7 17h2M11 17h2M15 17h2" />
    </g>
  ),
  shield: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l8 3v6c0 4-3.5 7.5-8 9-4.5-1.5-8-5-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </g>
  ),
  truck: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </g>
  ),
  download: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v12M6 12l6 6 6-6M5 20h14" />
    </g>
  ),
  search: (
    <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-5-5" />
    </g>
  ),
  wrench: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 6a4 4 0 11-4 4l-7 7 2 2 7-7a4 4 0 005-5l-3 3-2-2 3-3z" />
    </g>
  ),
  leaf: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 4c0 9-7 16-16 16 0-9 7-16 16-16z" />
      <path d="M4 20c4-4 8-6 12-8" />
    </g>
  ),
  layers: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l9 5-9 5-9-5z" />
      <path d="M3 13l9 5 9-5M3 18l9 5 9-5" />
    </g>
  ),
  /* --------------------------------------------------------------------
     Bottom-nav glyphs.
     Drawn on a shared 24px grid at 1.7 stroke so the row reads as one
     family. Each shape says something about its destination rather than
     falling back to a generic pictogram (§13).
     -------------------------------------------------------------------- */

  /* House with a solid door — reads instantly at 22px. */
  'nav-home': (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 10.6 12 4l8.5 6.6" />
      <path d="M5.6 9.6V20h12.8V9.6" />
      <path d="M9.9 20v-5.4h4.2V20" />
    </g>
  ),
  /* Stacked flooring tiles in perspective — the actual product. */
  'nav-products': (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3.4 20.6 8 12 12.6 3.4 8z" />
      <path d="M3.4 12.2 12 16.8l8.6-4.6" />
      <path d="M3.4 16.4 12 21l8.6-4.6" />
    </g>
  ),
  /* Floor plan / zoned environment — where the product is installed. */
  'nav-applications': (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="1.6" />
      <path d="M3.4 10.2h17.2M10.2 10.2v10.4" />
    </g>
  ),
  /* Factory silhouette — the company. */
  'nav-about': (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.2 20.6V10.4l5 3.1v-3.1l5 3.1v-3.1l5 3.1V4.6h2.6v16z" />
      <path d="M7 17.4h1.8M11.4 17.4h1.8M15.8 17.4h1.8" />
    </g>
  ),
  /* Envelope — start the conversation. */
  'nav-contact': (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5.4" width="18" height="13.2" rx="1.7" />
      <path d="M3.6 7 12 13l8.4-6" />
    </g>
  ),

  /* Sliders — the mobile filter trigger. */
  filter: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h9M17 17h3" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="15" cy="17" r="2" />
    </g>
  ),
  /* Corner brackets — "expand this image". */
  expand: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9V4h5M20 15v5h-5M15 4h5v5M9 20H4v-5" />
    </g>
  ),
  /* Certificate / documented process. */
  certificate: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 3h12v13H6z" />
      <path d="M9 7h6M9 10.5h6" />
      <path d="M9.5 16v5l2.5-1.6L14.5 21v-5" />
    </g>
  ),
  /* Calipers / measurement — technical specification. */
  gauge: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5a9 9 0 1117 0z" />
      <path d="M12 16l4.5-5.5" />
      <circle cx="12" cy="16" r="1.5" fill="currentColor" stroke="none" />
    </g>
  ),
  /* Clock — response window / after-sales timing. */
  clock: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </g>
  ),
  /* Compass — specification direction. */
  compass: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-1.6 5-5 1.6 1.6-5z" />
    </g>
  ),
  /* Sliders — fine-tuning parameters (customization, lead time). */
  sliders: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h9M17 18h3" />
      <circle cx="16" cy="6" r="2" />
      <circle cx="10" cy="12" r="2" />
      <circle cx="15" cy="18" r="2" />
    </g>
  ),
  /* Package — sample / shipment. */
  package: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7l9-4 9 4-9 4z" />
      <path d="M3 7v10l9 4 9-4V7M12 11v10" />
    </g>
  ),
  /* Clipboard — production planning. */
  clipboard: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v3H9z" />
      <path d="M6 5h12v15H6z" />
      <path d="M9 10h6M9 14h6M9 18h4" />
    </g>
  ),
  /* Box — packing. */
  box: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7l9-4 9 4v10l-9 4-9-4z" />
      <path d="M3 7l9 4 9-4M12 11v10" />
    </g>
  ),
};


export default function Icon({ name, size = 20, className = '', title, ...rest }) {
  const content = ICONS[name];
  if (!content) {
    if (process.env.NODE_ENV !== 'production') {
      // eslint-disable-next-line no-console
      console.warn(`[Icon] unknown icon name: ${name}`);
    }
    return null;
  }
  const ariaProps = title
    ? { role: 'img', 'aria-label': title }
    : { 'aria-hidden': true, focusable: false };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`icon ${className}`}
      {...ariaProps}
      {...rest}
    >
      {content}
    </svg>
  );
}

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(ICONS)).isRequired,
  size: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  className: PropTypes.string,
  title: PropTypes.string,
};
