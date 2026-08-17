import PropTypes from 'prop-types';

/**
 * <VisuallyHidden>
 * Screen-reader-only text. Use for icon-only buttons, etc.
 */
export default function VisuallyHidden({ as: Tag = 'span', children, ...rest }) {
  return <Tag className="sr-only" {...rest}>{children}</Tag>;
}

VisuallyHidden.propTypes = {
  as: PropTypes.elementType,
  children: PropTypes.node,
};
