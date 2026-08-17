import PropTypes from 'prop-types';
import Reveal from '../ui/Reveal.jsx';
import './SectionHeading.css';

/**
 * <SectionHeading>
 * Eyebrow + title + optional lede. Centered or left-aligned.
 */
export default function SectionHeading({
  eyebrow,
  title,
  lede,
  align = 'start',
  as: Tag = 'div',
  className = '',
}) {
  return (
    <Reveal as={Tag} className={`section-heading section-heading--${align} ${className}`}>
      {eyebrow && <div className="section-heading__eyebrow">{eyebrow}</div>}
      {title && <h2 className="section-heading__title">{title}</h2>}
      {lede && <p className="section-heading__lede">{lede}</p>}
    </Reveal>
  );
}

SectionHeading.propTypes = {
  eyebrow: PropTypes.node,
  title: PropTypes.node,
  lede: PropTypes.node,
  align: PropTypes.oneOf(['start', 'center']),
  as: PropTypes.elementType,
  className: PropTypes.string,
};
