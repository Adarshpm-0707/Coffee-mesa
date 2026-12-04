import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { milestones } from '../../../data/team';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { cn } from '../../../utils/cn';

const EASE = [0.22, 1, 0.36, 1];

export function TimelineSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const items = milestones.items;
  const activeItem = items[activeIndex] || items[0];

  const handleStep = (delta) => {
    setActiveIndex((prev) => (prev + delta + items.length) % items.length);
  };

  return (
    <Section tone="sand" bordered>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <Reveal>
            <SectionHeading eyebrow={milestones.eyebrow} title={milestones.title} />
          </Reveal>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous milestone"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-espresso/15 bg-cream text-espresso hover:bg-espresso hover:text-cream hover:border-espresso transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next milestone"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-espresso/15 bg-cream text-espresso hover:bg-espresso hover:text-cream hover:border-espresso transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Chapter Selector */}
        <div
          role="tablist"
          aria-label="Mesa Coffee milestones by year"
          className="grid grid-cols-2 sm:grid-cols-4 border border-espresso/12 bg-cream divide-x divide-y sm:divide-y-0 divide-espresso/12"
        >
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.year}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  'relative p-5 sm:p-6 text-left min-h-[76px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
                  isActive ? 'bg-espresso text-cream' : 'bg-cream text-espresso hover:bg-sand/40'
                )}
              >
                <span
                  className={cn(
                    'block font-sans text-[10px] font-medium uppercase tracking-[0.22em] mb-1.5',
                    isActive ? 'text-caramel' : 'text-mist'
                  )}
                >
                  Chapter {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-display text-2xl sm:text-3xl font-light tracking-[-0.02em] tabular-nums">
                  {item.year}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Milestone Stage */}
        <div className="mt-6 border border-espresso/12 bg-cream p-7 sm:p-10 lg:p-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.year}
              role="tabpanel"
              aria-label={`${activeItem.year} — ${activeItem.title}`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.35, ease: EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
            >
              <div className="lg:col-span-4">
                <p className="font-display text-6xl sm:text-7xl lg:text-8xl font-light tracking-[-0.04em] text-caramel leading-none tabular-nums">
                  {activeItem.year}
                </p>
              </div>
              <div className="lg:col-span-8 space-y-3 border-t lg:border-t-0 lg:border-l border-espresso/12 pt-6 lg:pt-0 lg:pl-12">
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-light tracking-[-0.02em] text-espresso">
                  {activeItem.title}
                </h3>
                <p className="text-sm sm:text-base text-mist leading-relaxed font-light max-w-2xl">
                  {activeItem.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </Section>
  );
}
