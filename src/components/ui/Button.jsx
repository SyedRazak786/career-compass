import { forwardRef } from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  outline: 'btn-secondary',
};

const SIZES = {
  sm: 'px-3.5 py-2 text-xs',
  md: '',
  lg: 'px-6 py-3.5 text-base',
};

/**
 * Button that renders as <button>, <a> or react-router <Link>.
 * Use `to` for internal navigation, `href` for external links.
 */
const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className = '', to, href, type = 'button', children, ...props },
  ref
) {
  const classes = `${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || ''} ${className}`.trim();

  if (to) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} className={classes} {...props}>
      {children}
    </button>
  );
});

export default Button;
