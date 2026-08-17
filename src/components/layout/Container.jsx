import PropTypes from 'prop-types';

/**
 * <Container>
 * Centered max-width wrapper with consistent horizontal padding.
 */
export default function Container({ as: Tag = 'div', className = '', children, ...rest }) {
  return <Tag className={`container ${className}`} {...rest}>{children}</Tag>;
}

Container.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
  children: PropTypes.node,
};
