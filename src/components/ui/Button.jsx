import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

import Icon from './Icon.jsx';
import './Button.css';

/**
 * <Button>
 * Polymorphic. Renders as:
 *   - <Link to>     if `to` is provided (react-router)
 *   - <a href>      if `href` is provided
 *   - <button>      otherwise
 *
 * Variants:
 *   'primary'       — restrained orange action
 *   'outline'       — hairline-bordered secondary on light surfaces
 *   'outline-light' — hairline-bordered secondary on dark surfaces
 *   'secondary'     — solid navy
 *   'ghost'         — text only (light)
 *   'ghost-light'   — text only (dark)
 *   'link'          — inline editorial link with underline
 *
 * Sizes:
 *   'sm' | 'md' | 'lg'
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    to,
    href,
    type = 'button',
    iconRight,
    iconLeft,
    fullWidth = false,
    className = '',
    children,
    ...rest
  },
  ref,
) {
  const size_for_link = variant === 'link' ? '' : `btn--${size}`;
  const classes = [
    'btn',
    `btn--${variant}`,
    size_for_link,
    fullWidth ? 'btn--block' : '',
    className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} className="btn__icon" size={size === 'lg' ? 20 : 16} />}
      <span className="btn__label">{children}</span>
      {iconRight && <Icon name={iconRight} className="btn__icon" size={size === 'lg' ? 20 : 16} />}
    </>
  );

  if (to) {
    return <Link ref={ref} to={to} className={classes} {...rest}>{content}</Link>;
  }
  if (href) {
    return <a ref={ref} href={href} className={classes} {...rest}>{content}</a>;
  }
  return <button ref={ref} type={type} className={classes} {...rest}>{content}</button>;
});

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'outline-light', 'ghost', 'ghost-light', 'link']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  to: PropTypes.string,
  href: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  iconRight: PropTypes.string,
  iconLeft: PropTypes.string,
  fullWidth: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node,
};

export default Button;
