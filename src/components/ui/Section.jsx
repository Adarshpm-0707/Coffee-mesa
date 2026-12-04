import { cn } from '../../utils/cn';

const toneClasses = {
  cream: 'bg-cream text-espresso',
  sand: 'bg-sand/45 text-espresso',
  espresso: 'bg-espresso text-cream',
};

const spacingClasses = {
  default: 'py-20 md:py-28 lg:py-36',
  compact: 'py-14 md:py-20 lg:py-24',
  none: '',
};

export function Section({
  children,
  tone = 'cream',
  spacing = 'default',
  bordered = false,
  className = '',
  id,
  ariaLabelledBy,
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        toneClasses[tone] || toneClasses.cream,
        spacingClasses[spacing] || spacingClasses.default,
        bordered && 'border-t border-espresso/10',
        className
      )}
    >
      {children}
    </section>
  );
}

