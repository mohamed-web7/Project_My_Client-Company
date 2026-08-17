import PropTypes from 'prop-types';
import useReveal from '../../hooks/useReveal.js';

/**
 * <Reveal>
 * Wraps children with an intersection-observer reveal. Fades + slides up
 * when the element enters the viewport. Respects prefers-reduced-motion.
 */
export default function Reveal({ children, as: Tag = 'div', className = '', delay = 0, ...rest }) {
  const [ref, visible] = useReveal();
  const style = delay ? { transitionDelay: `${delay}ms` } : undefined;
  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

Reveal.propTypes = {
  children: PropTypes.node,
  as: PropTypes.elementType,
  className: PropTypes.string,
  delay: PropTypes.number,
};
