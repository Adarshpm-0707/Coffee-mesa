import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { images } from '../../../data/images';
import { siteConfig } from '../../../data/siteConfig';
import { Container } from '../../../components/ui/Container';
import { Eyebrow } from '../../../components/ui/Eyebrow';
import { Button } from '../../../components/ui/Button';

export function StoryStripSection() {
  const shouldReduceMotion = useReducedMotion();
  const { storyStrip } = siteConfig.homeContent;
  const imageRef = useRef(null);

  const ease = [0.22, 1, 0.36, 1];
  const titleWords = String(storyStrip.title).split(' ');

  // Parallax: image drifts slightly inside its frame while scrolling
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const fadeUp = (delay, y = 24) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    transition: { duration: 0.8, delay, ease },
  });

  const titleContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
        delayChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: shouldReduceMotion ? { opacity: 0 } : { y: '110%', rotate: 3, opacity: 0 },
    visible: {
      y: 0,
      rotate: 0,
      opacity: 1,
      transition: { duration: shouldReduceMotion ? 0.3 : 0.9, ease },
    },
  };

  return (
    <section className="relative overflow-hidden bg-espresso py-20 text-cream sm:py-28 lg:py-36">
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-1/4 top-1/3 h-[600px] w-[600px] rounded-full bg-sand/10 blur-[160px]" />
      </div>

      <Container className="relative z-10">
        {/* Eyebrow row with animated hairline */}
        <div className="flex items-center gap-5">
          <motion.span
            aria-hidden="true"
            initial={shouldReduceMotion ? { opacity: 0 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.1, ease }}
            className="h-px flex-1 origin-left bg-cream/20"
          />
          <motion.div {...fadeUp(0.1, 0)}>
            <Eyebrow tone="cream" className="text-sand">
              {storyStrip.eyebrow}
            </Eyebrow>
          </motion.div>
        </div>

        {/* Oversized editorial title */}
        <motion.h2
          aria-label={String(storyStrip.title)}
          variants={titleContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="mt-10 max-w-6xl font-display text-5xl font-light leading-[1.04] tracking-[-0.035em] text-cream sm:text-6xl md:text-7xl xl:text-8xl"
        >
          {titleWords.map((word, i) => (
            <span key={`${word}-${i}`} className="inline">
              <span
                aria-hidden="true"
                className="inline-block overflow-hidden pb-[0.12em] align-bottom"
              >
                <motion.span variants={wordVariants} className="inline-block">
                  {word}
                </motion.span>
              </span>
              {i < titleWords.length - 1 ? ' ' : ''}
            </span>
          ))}
        </motion.h2>

        {/* Image + copy */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          {/* Image with smooth reveal + parallax */}
          <div ref={imageRef} className="lg:col-span-5">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 1.0, ease }}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl ring-1 ring-cream/15 bg-roast/40"
            >
              <motion.img
                src={images.storyStrip.src}
                alt={images.storyStrip.alt}
                decoding="async"
                style={shouldReduceMotion ? undefined : { y: parallaxY, scale: 1.14 }}
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-transparent"
              />
            </motion.div>
          </div>

          {/* Right Column: Editorial Provenance Top + Story Copy Bottom */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6 lg:col-start-7 lg:py-2">
            {/* Top Provenance & Roastery Ledger */}
            <div className="space-y-6">
              {storyStrip.originTag && (
                <motion.p
                  {...fadeUp(0.12, 14)}
                  className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-caramel"
                >
                  {storyStrip.originTag}
                </motion.p>
              )}

              {storyStrip.imageCaption && (
                <motion.p
                  {...fadeUp(0.2, 16)}
                  className="font-display text-2xl sm:text-3xl font-light leading-snug tracking-[-0.015em] text-cream/95 max-w-lg"
                >
                  {storyStrip.imageCaption}
                </motion.p>
              )}

              {storyStrip.roastMeta && (
                <motion.dl
                  {...fadeUp(0.26, 16)}
                  className="grid grid-cols-2 border-y border-cream/15 divide-x divide-cream/15"
                >
                  {storyStrip.roastMeta.map((item, idx) => (
                    <div
                      key={item.label}
                      className={idx === 0 ? 'py-5 pr-6' : 'py-5 pl-6'}
                    >
                      <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-cream/55">
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 font-display text-xl sm:text-2xl font-light text-sand tabular-nums">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </motion.dl>
              )}
            </div>

            {/* Bottom Narrative + CTA */}
            <div>
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { scaleX: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 1, delay: 0.2, ease }}
                aria-hidden="true"
                className="mb-8 h-px origin-left bg-sand/40"
              />

              <div className="space-y-5 text-base font-light leading-relaxed text-cream/75 sm:text-lg">
                {storyStrip.paragraphs.map((paragraph, i) => (
                  <motion.p key={paragraph} {...fadeUp(0.3 + i * 0.12)}>
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              <motion.div
                {...fadeUp(0.3 + storyStrip.paragraphs.length * 0.12 + 0.1, 16)}
                className="mt-10"
              >
                <Button to={storyStrip.ctaTo} variant="outline-light" size="lg">
                  {storyStrip.ctaLabel}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}