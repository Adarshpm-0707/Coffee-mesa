import { cn } from '../../utils/cn';

const toneStyles = {
  caramel: 'text-caramel',
  mist: 'text-mist',
  cream: 'text-cream/80',
  espresso: 'text-espresso',
};

export function Eyebrow({ children, tone = 'caramel', className = '' }) {
  return (
    <p
      className={cn(
        'font-sans text-xs font-medium uppercase tracking-[0.25em]',
        toneStyles[tone] || toneStyles.caramel,
        className
      )}
    >
      {children}
    </p>
  );
}

