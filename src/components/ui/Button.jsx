import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';

const variantStyles = {
  primary:
    'bg-espresso text-cream border-espresso hover:bg-roast hover:border-roast',
  outline:
    'bg-transparent text-espresso border-espresso hover:bg-espresso hover:text-cream',
  light:
    'bg-cream text-espresso border-cream hover:bg-sand hover:border-sand',
  'outline-light':
    'bg-transparent text-cream border-cream/80 hover:bg-cream hover:text-espresso',
  ghost:
    'bg-transparent text-espresso border-transparent hover:bg-sand/60',
};

const sizeStyles = {
  sm: 'px-5 py-2.5 text-xs tracking-[0.18em] min-h-[44px]',
  md: 'px-7 py-3 text-xs tracking-[0.18em] min-h-[44px]',
  lg: 'px-8 py-3.5 text-xs tracking-[0.2em] min-h-[48px]',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  type = 'button',
  fullWidth = false,
  disabled = false,
  className = '',
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2.5 border rounded-none font-sans font-medium uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none',
    variantStyles[variant] || variantStyles.primary,
    sizeStyles[size] || sizeStyles.md,
    fullWidth ? 'w-full' : 'w-full sm:w-auto',
    className
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}

