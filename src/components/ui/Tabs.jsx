import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

export function Tabs({
  tabs = [],
  activeTab,
  onChange,
  ariaLabel = 'Categories',
  layoutId = 'mesa-tab-underline',
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'flex items-center gap-6 sm:gap-10 overflow-x-auto no-scrollbar border-b border-espresso/12',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab)}
            className={cn(
              'relative shrink-0 min-h-[48px] py-3 px-1 font-sans text-xs font-medium uppercase tracking-[0.2em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
              isActive ? 'text-espresso' : 'text-mist hover:text-espresso'
            )}
          >
            {tab}
            {isActive && (
              <motion.span
                layoutId={shouldReduceMotion ? undefined : layoutId}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-espresso"
                aria-hidden="true"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

