import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

import Icon from './Icon.jsx';
import './Button.css';

/**
 * <Button>
 * Polymorphic action element.
 *
 *   to="/route"   → react-router <Link>
 *   to="#anchor"  → plain <a href> (see note below)
 *   href=…        → plain <a>
 *   otherwise     → <button>
 *
 * WHY THE HASH CASE IS SPECIAL
 * A bare `to="#request"` handed to <Link> is resolved as a *relative route*,
 * so on /products/gym-rubber-floor-mat it navigated instead of scrolling to
 * the in-page target. Anchors within the current document are therefore
 * rendered as real <a href> elements.
 *
 * Variants: primary (orange, conversion only) · secondary (navy) · outline ·
 * outline-light · ghost · ghost-light · link.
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
  const classes = [
    'btn',
    `btn--${variant}`,
    variant === 'link' ? '' : `btn--${size}`,
    fullWidth ? 'btn--block' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconSize = size === 'lg' ? 20 : 17;

  /* Directional glyphs carry `icon-dir` so they mirror in RTL — a "forward"
     arrow must point toward the reading direction, not away from it. */
  const isDirectional = (name) => name === 'arrow' || name === 'chevron';
  const iconClass = (name) => `btn__icon${isDirectional(name) ? ' icon-dir' : ''}`;

  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} className={iconClass(iconLeft)} size={iconSize} />}
      <span className="btn__label">{children}</span>
      {iconRight && <Icon name={iconRight} className={iconClass(iconRight)} size={iconSize} />}
    </>
  );

  const isHash = typeof to === 'string' && to.startsWith('#');

  if (to && !isHash) {
    return (
      <Link ref={ref} to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }
  if (href || isHash) {
    return (
      <a ref={ref} href={href || to} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} className={classes} {...rest}>
      {content}
    </button>
  );
});

Button.propTypes = {
  variant: PropTypes.oneOf([
    'primary',
    'secondary',
    'outline',
    'outline-light',
    'ghost',
    'ghost-light',
    'link',
  ]),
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
