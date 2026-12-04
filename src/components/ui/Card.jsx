import { cn } from '../../utils/cn';

export function Card({
  children,
  className = '',
  hoverable = false,
  as: Component = 'div',
}) {
  return (
    <Component
      className={cn(
        'border border-espresso/12 bg-cream rounded-none transition-colors duration-300',
        hoverable && 'hover:border-caramel/60',
        className
      )}
    >
      {children}
    </Component>
  );
}

