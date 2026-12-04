import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Briefcase, ChevronDown, Clock, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

export function JobCard({ job, onApply, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const shouldReduceMotion = useReducedMotion();
  const panelId = `job-details-${job.id}`;

  return (
    <article className="border border-espresso/12 bg-cream transition-colors hover:border-espresso/25">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full p-6 sm:p-8 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-h-[72px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
      >
        <div className="space-y-2.5">
          <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-espresso leading-tight">
            {job.title}
          </h3>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-xs uppercase tracking-[0.18em] text-mist">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-caramel" aria-hidden="true" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-caramel" aria-hidden="true" />
              {job.type}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-caramel" aria-hidden="true" />
              {job.experience}
            </span>
          </div>
        </div>

        <span className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.2em] text-espresso shrink-0 self-start sm:self-center">
          <span>{isOpen ? 'Close' : 'Details'}</span>
          <ChevronDown
            className={cn(
              'w-4 h-4 transition-transform duration-300',
              isOpen && 'rotate-180'
            )}
            aria-hidden="true"
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.2 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden"
          >
            <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-espresso/10 space-y-6">
              <p className="text-sm sm:text-base text-espresso/85 leading-relaxed pt-4 max-w-3xl">
                {job.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-caramel mb-3">
                    Responsibilities
                  </h4>
                  <ul className="space-y-2 text-sm text-mist leading-relaxed list-disc pl-4">
                    {job.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-caramel mb-3">
                    Requirements
                  </h4>
                  <ul className="space-y-2 text-sm text-mist leading-relaxed list-disc pl-4">
                    {job.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {onApply && (
                <div className="pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onApply(job.title)}
                  >
                    Apply for {job.title}
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

