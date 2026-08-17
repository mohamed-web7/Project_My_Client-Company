import PropTypes from 'prop-types';
import Container from './Container.jsx';
import './Section.css';

/**
 * <Section>
 *   tone: 'light' (default) | 'surface' | 'deep' (navy) | 'dark' (near-black)
 *   bleed: removes vertical padding so an inner element can be full-bleed.
 *   contained: wraps children in <Container>. Set false for full-bleed inner
 *               content.
 */
export default function Section({
  as: Tag = 'section',
  tone = 'light',
  bleed = false,
  contained = true,
  className = '',
  children,
  id,
  ...rest
}) {
  const inner = contained
    ? <Container className="section__inner">{children}</Container>
    : children;
  return (
    <Tag id={id} className={`section section--${tone} ${bleed ? 'section--bleed' : ''} ${className}`} {...rest}>
      {inner}
    </Tag>
  );
}

Section.propTypes = {
  as: PropTypes.elementType,
  tone: PropTypes.oneOf(['light', 'surface', 'deep', 'dark']),
  bleed: PropTypes.bool,
  contained: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
  id: PropTypes.string,
};
