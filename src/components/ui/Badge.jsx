import { cn } from '../../utils/cn';

const tagStyles = {
  Bestseller: 'border-caramel/50 bg-caramel/10 text-roast',
  Vegan: 'border-espresso/20 bg-sand/50 text-espresso',
  New: 'border-espresso bg-espresso text-cream',
  default: 'border-espresso/15 bg-transparent text-mist',
};

export function Badge({ children, variant, className = '' }) {
  const styleKey = variant || (typeof children === 'string' && tagStyles[children] ? children : 'default');

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 border rounded-none font-sans text-[10px] font-medium uppercase tracking-[0.18em]',
        tagStyles[styleKey] || tagStyles.default,
        className
      )}
    >
      {children}
    </span>
  );
}

