import PropTypes from 'prop-types';
import './Editorial.css';

/**
 * SectionNumber — the leading micro-label "01 — MANUFACTURING" used as
 * a connective tissue between sections across the new design system.
 *
 * Renders either:
 *   <SectionNumber number="01" label="Manufacturing" />
 *   <SectionNumber label="Manufacturing" />       // auto-increment not supported; pass number
 */
export function SectionNumber({ number, label, tone = 'brand' }) {
  return (
    <span className={`edn edn--${tone}`}>
      <span className="edn__num">{number}</span>
      {label && <span className="edn__sep" aria-hidden="true">·</span>}
      {label && <span className="edn__label">{label}</span>}
    </span>
  );
}

SectionNumber.propTypes = {
  number: PropTypes.string.isRequired,
  label: PropTypes.string,
  tone: PropTypes.oneOf(['brand', 'orange', 'plain']),
};

/**
 * SectionHeader — pairs a section number with an eyebrow line, headline
 * and optional lede. Centered or left aligned.
 */
export function SectionHeader({
  number,
  eyebrow,
  title,
  lede,
  align = 'start',
  tone = 'plain',
  as: Tag = 'div',
  className = '',
}) {
  return (
    <Tag className={`section-hdr section-hdr--${align} section-hdr--${tone} ${className}`}>
      {(number || eyebrow) && (
        <div className="section-hdr__meta">
          {number && <SectionNumber number={number} label={eyebrow} tone={tone === 'dark' ? 'orange' : 'brand'} />}
          {!number && eyebrow && <span className="eyebrow">{eyebrow}</span>}
        </div>
      )}
      {title && <h2 className="section-hdr__title">{title}</h2>}
      {lede && <p className="section-hdr__lede">{lede}</p>}
    </Tag>
  );
}

SectionHeader.propTypes = {
  number: PropTypes.string,
  eyebrow: PropTypes.string,
  title: PropTypes.node,
  lede: PropTypes.node,
  align: PropTypes.oneOf(['start', 'center']),
  tone: PropTypes.oneOf(['plain', 'dark']),
  as: PropTypes.elementType,
  className: PropTypes.string,
};

/**
 * ProcessStep — a single step in a numbered process sequence.
 * Renders a thin hairline + large number + title + body. Used both
 * vertically and horizontally.
 */
export function ProcessStep({
  number,
  title,
  body,
  variant = 'vertical',
  as: Tag = 'div',
  className = '',
}) {
  return (
    <Tag className={`process-step process-step--${variant} ${className}`}>
      <span className="process-step__num" aria-hidden="true">{number}</span>
      <div className="process-step__body">
        {title && <h3 className="process-step__title">{title}</h3>}
        {body && <p className="process-step__body-text">{body}</p>}
      </div>
    </Tag>
  );
}

ProcessStep.propTypes = {
  number: PropTypes.string.isRequired,
  title: PropTypes.node,
  body: PropTypes.node,
  variant: PropTypes.oneOf(['vertical', 'horizontal']),
  as: PropTypes.elementType,
  className: PropTypes.string,
};

/**
 * Rule — an editorial divider. Hairline by default.
 */
export function Rule({ tone = 'light', className = '' }) {
  return <hr className={`rule rule--${tone} ${className}`} aria-hidden="true" />;
}

Rule.propTypes = {
  tone: PropTypes.oneOf(['light', 'strong', 'dark']),
  className: PropTypes.string,
};

/**
 * Statement — large editorial statement text used for max-impact moments.
 */
export function Statement({ children, size = 'xl', tone = 'plain', className = '' }) {
  return (
    <p className={`statement statement--${size} statement--${tone} ${className}`}>
      {children}
    </p>
  );
}

Statement.propTypes = {
  children: PropTypes.node,
  size: PropTypes.oneOf(['lg', 'xl', 'display']),
  tone: PropTypes.oneOf(['plain', 'dark']),
  className: PropTypes.string,
};
