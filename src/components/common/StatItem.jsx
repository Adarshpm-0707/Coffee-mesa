import { CountUp } from '../motion/CountUp';
import { cn } from '../../utils/cn';

export function StatItem({ stat, light = false, indexLabel }) {
  return (
    <div
      className={cn(
        'py-6 sm:py-4 border-t sm:border-t-0 sm:border-l first:border-t-0 sm:first:border-l-0 sm:pl-8 first:sm:pl-0',
        light ? 'border-cream/15' : 'border-espresso/12'
      )}
    >
      {indexLabel && (
        <span
          className={cn(
            'block font-sans text-[10px] font-medium uppercase tracking-[0.25em] mb-3',
            light ? 'text-caramel' : 'text-mist'
          )}
        >
          {indexLabel}
        </span>
      )}
      <div
        className={cn(
          'font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] tabular-nums',
          light ? 'text-cream' : 'text-espresso'
        )}
      >
        <CountUp target={stat.value} suffix={stat.suffix} />
      </div>
      <p
        className={cn(
          'mt-2 font-sans text-xs font-medium uppercase tracking-[0.22em]',
          light ? 'text-cream/65' : 'text-mist'
        )}
      >
        {stat.label}
      </p>
    </div>
  );
}
