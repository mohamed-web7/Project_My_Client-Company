import PropTypes from 'prop-types';
import './Badge.css';

/**
 * <Badge>
 * Small inline status / category label.
 * Tones: 'neutral' (default), 'brand', 'success', 'warning', 'error'.
 */
export default function Badge({
  tone = 'neutral',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'badge',
    `badge--${tone}`,
    `badge--${size}`,
    className,
  ].filter(Boolean).join(' ');
  return (
    <span className={classes} {...rest}>{children}</span>
  );
}

Badge.propTypes = {
  tone: PropTypes.oneOf(['neutral', 'brand', 'success', 'warning', 'error']),
  size: PropTypes.oneOf(['sm', 'md']),
  className: PropTypes.string,
  children: PropTypes.node,
};
