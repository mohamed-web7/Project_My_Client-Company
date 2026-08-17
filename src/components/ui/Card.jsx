import PropTypes from 'prop-types';
import './Card.css';

/**
 * <Card>
 * Surface with consistent radius, border and shadow. Three elevations.
 */
export default function Card({
  elevation = 1,
  padding = 'md',
  className = '',
  as: Tag = 'div',
  children,
  ...rest
}) {
  const classes = [
    'card',
    `card--elev-${elevation}`,
    `card--pad-${padding}`,
    className,
  ].filter(Boolean).join(' ');
  return (
    <Tag className={classes} {...rest}>{children}</Tag>
  );
}

Card.propTypes = {
  elevation: PropTypes.oneOf([0, 1, 2, 3]),
  padding: PropTypes.oneOf(['none', 'sm', 'md', 'lg']),
  className: PropTypes.string,
  as: PropTypes.elementType,
  children: PropTypes.node,
};
