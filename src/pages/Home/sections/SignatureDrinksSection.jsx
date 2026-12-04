import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { menuItems } from '../../../data/menu';
import { siteConfig } from '../../../data/siteConfig';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Reveal } from '../../../components/motion/Reveal';
import { cn } from '../../../utils/cn';

const EASE = [0.22, 1, 0.36, 1];

export function SignatureDrinksSection() {
  const { signatureSection } = siteConfig.homeContent;
  const featuredDrinks = menuItems.filter((item) => item.featured);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const activeDrink = featuredDrinks[activeIndex] || featuredDrinks[0];
  const totalDrinks = featuredDrinks.length;

  const handleStep = (delta) => {
    setActiveIndex((prev) => (prev + delta + totalDrinks) % totalDrinks);
  };

  if (!activeDrink) return null;

  return (
    <Section tone="sand" bordered>
      <Container>
        {/* Top Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 md:pb-14 border-b border-espresso/12">
          <Reveal>
            <SectionHeading
              eyebrow={signatureSection.eyebrow}
              title={signatureSection.title}
              subtitle={signatureSection.subtitle}
            />
          </Reveal>
          <Reveal delay={0.1} className="shrink-0">
            <Button to={signatureSection.viewAllTo} variant="outline" size="md">
              {signatureSection.viewAllLabel}
            </Button>
          </Reveal>
        </div>

        {/* Interactive Split Showcase */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive Signature Drink Ledger */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <ul
              aria-label="Signature drinks showcase"
              className="border-y border-espresso/12 divide-y divide-espresso/12"
            >
              {featuredDrinks.map((item, index) => {
                const isActive = index === activeIndex;
                const indexLabel = String(index + 1).padStart(2, '0');

                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className={cn(
                        'relative w-full text-left py-6 sm:py-7 px-5 sm:px-6 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
                        isActive ? 'bg-cream' : 'bg-transparent hover:bg-cream/55'
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={
                            shouldReduceMotion ? undefined : 'signature-active-accent'
                          }
                          transition={{ duration: 0.35, ease: EASE }}
                          aria-hidden="true"
                          className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-espresso"
                        />
                      )}

                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2 pr-2">
                          <div className="flex flex-wrap items-center gap-3">
                            <span
                              className={cn(
                                'font-sans text-[11px] font-medium uppercase tracking-[0.22em] transition-colors',
                                isActive ? 'text-caramel' : 'text-mist'
                              )}
                            >
                              {indexLabel} · {item.category}
                            </span>
                            {item.tags &&
                              item.tags.map((tag) => (
                                <Badge key={tag}>{tag}</Badge>
                              ))}
                          </div>

                          <h3
                            className={cn(
                              'font-display text-2xl sm:text-3xl font-light tracking-[-0.02em] leading-snug transition-colors',
                              isActive ? 'text-espresso' : 'text-espresso/75'
                            )}
                          >
                            {item.name}
                          </h3>

                          <p className="text-sm text-mist leading-relaxed max-w-lg">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex flex-col items-end justify-between self-stretch shrink-0">
                          <span className="font-sans text-sm sm:text-base font-medium text-espresso tabular-nums pt-0.5">
                            ₹{item.price}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className={cn(
                              'w-4 h-4 mt-4 transition-all duration-300',
                              isActive
                                ? 'text-espresso translate-x-0 translate-y-0 opacity-100'
                                : 'text-mist -translate-x-1 translate-y-1 opacity-40'
                            )}
                          />
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Framed Photography Stage */}
          <div className="order-1 lg:order-2 lg:col-span-6 lg:sticky lg:top-28">
            <Reveal delay={0.1}>
              <div className="border border-espresso/12 bg-cream p-3 sm:p-4 max-w-lg mx-auto lg:max-w-none">
                <div className="relative aspect-[3/4] overflow-hidden bg-sand/50">
                  <AnimatePresence mode="wait">
                    {activeDrink.image && (
                      <motion.div
                        key={activeDrink.id}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 1.05 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
                        transition={{
                          duration: shouldReduceMotion ? 0.2 : 0.45,
                          ease: EASE,
                        }}
                        className="h-full w-full"
                      >
                        <img
                          src={activeDrink.image.src}
                          alt={activeDrink.image.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Stage Caption & Step Controls */}
                <div className="pt-4 pb-1 px-1 flex items-center justify-between gap-4 border-t border-espresso/10 mt-3 sm:mt-4">
                  <div className="min-w-0">
                    <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-caramel">
                      {String(activeIndex + 1).padStart(2, '0')} /{' '}
                      {String(totalDrinks).padStart(2, '0')} · {activeDrink.category}
                    </p>
                    <p className="font-display text-lg sm:text-xl font-normal tracking-[-0.015em] text-espresso truncate mt-0.5">
                      {activeDrink.name}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous signature drink"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-espresso/15 text-espresso hover:bg-espresso hover:text-cream hover:border-espresso transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next signature drink"
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center border border-espresso/15 text-espresso hover:bg-espresso hover:text-cream hover:border-espresso transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
