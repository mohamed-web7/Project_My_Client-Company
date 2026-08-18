import PropTypes from 'prop-types';

import Container from './Container.jsx';
import Breadcrumb from './Breadcrumb.jsx';
import './PageIntro.css';

/**
 * <PageIntro>
 * The compact opening block for internal pages.
 *
 * WHAT THIS REPLACES
 * The old <PageHero> gave every internal page the same treatment: a tall band
 * of empty space, an eyebrow, a title and a lede. Six pages opened identically
 * and each wasted most of a viewport before any real content (§23, §56).
 *
 * The variants below are not skins of one layout — they have different grids,
 * different vertical rhythm and different relationships to imagery, so the
 * pages read as a family rather than as clones:
 *
 *   'compact'    Title + lede on a hairline-ruled band. Tight. The baseline.
 *   'split'      Copy beside a portrait image. Asymmetric 7/5.
 *   'panel'      Copy over a wide image, dark scrim, text inset at the end.
 *   'technical'  Navy band with a metadata rail — engineering register.
 *
 * `aside` renders in the intro's trailing corner (a count, a control, a stat)
 * so pages that need a control near the title do not have to add a second row.
 */
export default function PageIntro({
  variant = 'compact',
  eyebrow,
  title,
  lede,
  breadcrumb = [],
  imageSrc,
  imageAlt = '',
  meta = [],
  aside = null,
  actions = null,
  align = 'start',
  id,
  className = '',
}) {
  const classes = [
    'page-intro',
    `page-intro--${variant}`,
    `page-intro--${align}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const isDark = variant === 'panel' || variant === 'technical';

  const copy = (
    <div className="page-intro__copy">
      {breadcrumb.length > 0 && (
        <Breadcrumb
          items={breadcrumb}
          tone={isDark ? 'dark' : 'light'}
          className="page-intro__crumb"
        />
      )}
      {eyebrow && <span className={`edn ${isDark ? 'edn--on-dark' : ''}`}>{eyebrow}</span>}
      <h1 className="page-intro__title">{title}</h1>
      {lede && <p className="page-intro__lede">{lede}</p>}
      {actions && <div className="page-intro__actions btn-row">{actions}</div>}
    </div>
  );

  return (
    <section className={classes} id={id}>
      {variant === 'panel' && imageSrc && (
        <div className="page-intro__bg" aria-hidden="true">
          <img src={imageSrc} alt="" loading="eager" fetchPriority="high" decoding="async" />
        </div>
      )}

      <Container className="page-intro__inner">
        {variant === 'split' ? (
          <>
            {copy}
            {imageSrc && (
              <figure className="page-intro__figure">
                <img src={imageSrc} alt={imageAlt} loading="eager" decoding="async" />
              </figure>
            )}
          </>
        ) : (
          <>
            {copy}
            {aside && <div className="page-intro__aside">{aside}</div>}
          </>
        )}

        {meta.length > 0 && (
          <dl className="page-intro__meta">
            {meta.map((m) => (
              <div key={m.label} className="page-intro__meta-item">
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}

PageIntro.propTypes = {
  variant: PropTypes.oneOf(['compact', 'split', 'panel', 'technical']),
  eyebrow: PropTypes.node,
  title: PropTypes.node.isRequired,
  lede: PropTypes.node,
  breadcrumb: PropTypes.array,
  imageSrc: PropTypes.string,
  imageAlt: PropTypes.string,
  meta: PropTypes.arrayOf(
    PropTypes.shape({ label: PropTypes.string, value: PropTypes.node }),
  ),
  aside: PropTypes.node,
  actions: PropTypes.node,
  align: PropTypes.oneOf(['start', 'center']),
  id: PropTypes.string,
  className: PropTypes.string,
};
