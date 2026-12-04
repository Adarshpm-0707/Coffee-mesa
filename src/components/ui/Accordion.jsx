import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Accordion({ items = [], allowMultiple = false, className = '' }) {
  const [openIds, setOpenIds] = useState(() => (items[0] ? [items[0].id] : []));
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={cn('divide-y divide-espresso/12 border-y border-espresso/12', className)}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="w-full py-6 min-h-[56px] flex items-center justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
            >
              <span className="font-display text-lg sm:text-xl font-normal tracking-[-0.015em] text-espresso group-hover:text-roast transition-colors">
                {item.question}
              </span>
              <span
                className="w-8 h-8 flex items-center justify-center shrink-0 border border-espresso/15 text-espresso group-hover:border-caramel group-hover:text-caramel transition-colors"
                aria-hidden="true"
              >
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-12 text-sm sm:text-base text-mist leading-relaxed max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

