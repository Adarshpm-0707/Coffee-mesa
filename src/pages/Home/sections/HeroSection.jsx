import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { images } from '../../../data/images';
import { menuItems } from '../../../data/menu';
import { siteConfig } from '../../../data/siteConfig';
import { useMediaQuery } from '../../../hooks/useMediaQuery';
import { Container } from '../../../components/ui/Container';
import { cn } from '../../../utils/cn';

const EASE = [0.22, 1, 0.36, 1];

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [deckIndex, setDeckIndex] = useState(0);
  const { hero } = siteConfig.homeContent;
  const featuredPours = menuItems.filter((item) => item.featured && item.image);
  const headlineLines = hero.headlineLines || [hero.headline];

  const cycleDeck = () => {
    if (featuredPours.length > 0) {
      setDeckIndex((prev) => (prev + 1) % featuredPours.length);
    }
  };

  const renderAnimatedLines = (highlightSlowly = false) => {
    let runningWordIndex = 0;
    return headlineLines.map((line, lineIndex) => {
      const lineWords = line.split(' ');
      return (
        <span key={line} className="block whitespace-nowrap">
          {lineWords.map((word, wordIdx) => {
            const currentIndex = runningWordIndex;
            runningWordIndex += 1;
            const isCaramelAccent = highlightSlowly && lineIndex === 0 && wordIdx === 1;
            const gradientClass = isCaramelAccent
              ? 'bg-gradient-to-r from-[#E8DFD3] via-[#D2AA82] to-caramel bg-clip-text text-transparent'
              : lineIndex === 0
              ? 'bg-gradient-to-br from-cream via-[#EFE6DA] to-[#D6BC9F] bg-clip-text text-transparent'
              : 'bg-gradient-to-br from-[#EFE6DA] via-[#D6BC9F] to-caramel bg-clip-text text-transparent';

            return (
              <span key={`${word}-${currentIndex}`} className="inline">
                <span
                  aria-hidden="true"
                  className="inline-block overflow-hidden align-bottom pb-[0.08em]"
                >
                  <motion.span
                    className={cn('inline-block pb-[0.04em]', gradientClass)}
                    initial={shouldReduceMotion ? { opacity: 0 } : { y: '110%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.3 : 0.85,
                      delay: shouldReduceMotion ? 0 : 0.1 + currentIndex * 0.08,
                      ease: EASE,
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {wordIdx < lineWords.length - 1 ? ' ' : ''}
              </span>
            );
          })}
        </span>
      );
    });
  };

  if (!isDesktop) {
    return (
      <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-espresso text-cream pt-28 pb-8">
        {/* Layer 1: Full-Bleed Atmospheric Mobile Background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <motion.img
            src={images.heroMobile.src}
            alt={images.heroMobile.alt}
            decoding="async"
            initial={shouldReduceMotion ? { opacity: 0.4 } : { scale: 1.08, opacity: 0.4 }}
            animate={{ scale: 1, opacity: 0.45 }}
            transition={{ duration: shouldReduceMotion ? 0.4 : 1.6, ease: EASE }}
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-espresso/90 via-espresso/65 to-espresso/95"
          />
          <div
            aria-hidden="true"
            className="absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-caramel/20 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="absolute -left-24 bottom-1/4 h-72 w-72 rounded-full bg-sand/10 blur-[100px]"
          />
        </div>

        {/* Oversized Editorial Watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute left-1/2 top-24 -translate-x-1/2 font-hero text-[6.5rem] sm:text-[9rem] font-bold tracking-[0.14em] text-cream/[0.04] whitespace-nowrap z-0"
        >
          {siteConfig.brand.wordmark}
        </span>

        <Container className="relative z-10 flex flex-1 flex-col justify-between gap-6">
          {/* Bold Square-Type Maximalist Title */}
          <div className="pt-1">
            <h1
              aria-label={hero.headline}
              className="font-hero text-[2.45rem] min-[375px]:text-[3.15rem] min-[414px]:text-[3.5rem] sm:text-[4.85rem] md:text-[5.75rem] font-semibold tracking-[-0.04em] leading-[0.95] text-cream text-left"
            >
              {renderAnimatedLines(true)}
            </h1>
          </div>

          {/* Unique Interactive Layered Pour Deck */}
          {featuredPours.length > 0 && (
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.3 : 0.85,
                delay: shouldReduceMotion ? 0 : 0.22,
                ease: EASE,
              }}
              className="flex flex-col items-center gap-4 py-1"
            >
              <div className="relative h-[240px] min-[380px]:h-[275px] sm:h-[330px] w-[76%] max-w-[230px] min-[380px]:max-w-[260px] sm:max-w-[300px]">
                {featuredPours.map((pour, idx) => {
                  const offset = (idx - deckIndex + featuredPours.length) % featuredPours.length;
                  const isFront = offset === 0;
                  const isSecond = offset === 1;
                  const isLast = offset === featuredPours.length - 1;
                  const isVisible = isFront || isSecond || isLast;

                  if (!isVisible) return null;

                  const cardMotion = shouldReduceMotion
                    ? { opacity: isFront ? 1 : 0, zIndex: isFront ? 30 : 10 }
                    : isFront
                    ? { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 30 }
                    : isSecond
                    ? { x: 22, y: 8, rotate: 5, scale: 0.92, opacity: 0.72, zIndex: 20 }
                    : { x: -20, y: 10, rotate: -5, scale: 0.88, opacity: 0.55, zIndex: 10 };

                  return (
                    <motion.button
                      key={pour.id}
                      type="button"
                      onClick={cycleDeck}
                      aria-label={`Next featured pour — currently ${pour.name}`}
                      animate={cardMotion}
                      transition={{ duration: 0.55, ease: EASE }}
                      style={{ transformOrigin: 'center bottom' }}
                      className={cn(
                        'absolute inset-0 w-full h-full overflow-hidden rounded-3xl bg-roast shadow-[0_28px_60px_rgba(0,0,0,0.55)] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
                        isFront ? 'cursor-pointer' : 'pointer-events-none'
                      )}
                    >
                      <img
                        src={pour.image.src}
                        alt={pour.image.alt}
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/15 to-transparent"
                      />
                      {isFront && (
                        <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                          <div className="min-w-0">
                            <span className="block font-sans text-[9px] uppercase tracking-[0.22em] text-caramel">
                              {String(idx + 1).padStart(2, '0')} · {pour.category}
                            </span>
                            <span className="block font-display text-base sm:text-lg font-normal text-cream truncate">
                              {pour.name}
                            </span>
                          </div>
                          <span className="font-sans text-xs font-medium text-sand tabular-nums shrink-0">
                            ₹{pour.price}
                          </span>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* Minimal Tap Indicators */}
              <div className="flex items-center gap-2" role="group" aria-label="Select featured pour">
                {featuredPours.map((pour, idx) => {
                  const active = idx === deckIndex;
                  return (
                    <button
                      key={pour.id}
                      type="button"
                      onClick={() => setDeckIndex(idx)}
                      aria-label={`Show ${pour.name}`}
                      aria-pressed={active}
                      className="min-h-[36px] px-1 flex items-center justify-center focus-visible:outline-none"
                    >
                      <span
                        className={cn(
                          'block h-[3px] rounded-full transition-all duration-300',
                          active ? 'w-7 bg-caramel' : 'w-2 bg-cream/30 hover:bg-cream/60'
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Bottom Narrative + Luxury Pill Action Dock */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.3 : 0.75,
              delay: shouldReduceMotion ? 0 : 0.45,
              ease: EASE,
            }}
            className="space-y-4 pt-1"
          >
            <p className="text-xs min-[380px]:text-sm sm:text-base font-light leading-relaxed text-cream/80">
              {hero.subtext}
            </p>

            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
              <Link
                to={hero.primaryCta.to}
                className="group inline-flex items-center justify-between gap-3 min-h-[50px] pl-5 pr-2 py-2 rounded-full bg-gradient-to-r from-cream to-sand text-espresso shadow-lg hover:brightness-95 transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
              >
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em]">
                  {hero.primaryCta.label}
                </span>
                <span
                  aria-hidden="true"
                  className="w-8 h-8 rounded-full bg-espresso text-cream flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>

              <Link
                to={hero.secondaryCta.to}
                className="group inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-2 rounded-full border border-caramel/50 bg-espresso/60 backdrop-blur-md text-cream hover:bg-caramel hover:text-espresso hover:border-caramel transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
              >
                <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em]">
                  {hero.secondaryCta.label}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>
    );
  }

  // Laptop & Desktop View (>= 1024px) — Preserved Exact Layout & Hero Image
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-espresso text-cream pt-28 sm:pt-32 pb-8 sm:pb-12">
      {/* Full-bleed desktop background photography */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src={images.hero.src}
          alt={images.hero.alt}
          decoding="async"
          initial={shouldReduceMotion ? { opacity: 0.85 } : { scale: 1.07, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0.45 : 1.5, ease: EASE }}
          className="h-full w-full object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/30 to-espresso/90"
        />
      </div>

      {/* Diagonal Top-Left Headline & Bottom-Right Action Block */}
      <Container className="relative z-10 flex flex-1 flex-col justify-between">
        <div className="mx-0 max-w-none text-left pt-6">
          <h1
            aria-label={hero.headline}
            className="font-hero text-[4.5rem] xl:text-[5.5rem] 2xl:text-[6.25rem] font-medium tracking-[-0.03em] leading-[0.98] text-cream text-left"
          >
            {renderAnimatedLines(false)}
          </h1>
        </div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.3 : 0.8,
            delay: shouldReduceMotion ? 0 : 0.45,
            ease: EASE,
          }}
          className="ml-auto w-full max-w-md text-right pt-10 pb-4"
        >
          <p className="text-lg font-light leading-relaxed text-cream/85">
            {hero.subtext}
          </p>

          <div className="mt-7 flex flex-row items-center justify-end gap-3.5">
            <Link
              to={hero.primaryCta.to}
              className="group inline-flex items-center justify-center gap-4 min-h-[52px] pl-6 pr-2.5 py-2 rounded-full bg-cream text-espresso hover:bg-sand transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
            >
              <span className="font-sans text-xs font-medium uppercase tracking-[0.18em]">
                {hero.primaryCta.label}
              </span>
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full bg-espresso text-cream flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12 shrink-0"
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link>

            <Link
              to={hero.secondaryCta.to}
              className="group inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 py-3 rounded-full border border-cream/30 bg-espresso/35 backdrop-blur-md text-cream hover:bg-cream hover:text-espresso hover:border-cream transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
            >
              <span className="font-sans text-xs font-medium uppercase tracking-[0.18em]">
                {hero.secondaryCta.label}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
