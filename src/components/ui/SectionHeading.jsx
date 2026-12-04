import { cn } from '../../utils/cn';
import { Eyebrow } from './Eyebrow';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  as: HeadingTag = 'h2',
  id,
  className = '',
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <Eyebrow tone={light ? 'cream' : 'caramel'} className="mb-3.5">
          {eyebrow}
        </Eyebrow>
      )}
      <HeadingTag
        id={id}
        className={cn(
          'font-display text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.025em] leading-[1.1]',
          light ? 'text-cream' : 'text-espresso'
        )}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-sm sm:text-base leading-relaxed font-light',
            light ? 'text-cream/75' : 'text-mist'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

