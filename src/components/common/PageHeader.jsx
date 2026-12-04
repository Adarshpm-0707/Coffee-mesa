import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Container } from '../ui/Container';
import { Eyebrow } from '../ui/Eyebrow';

const EASE = [0.22, 1, 0.36, 1];

export function PageMeta({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbs = [],
  image,
  imageCaption,
}) {
  const shouldReduceMotion = useReducedMotion();
  const titleWords = String(title || '').split(' ');

  return (
    <section className="relative bg-cream border-b border-espresso/10 pt-28 md:pt-36 pb-14 md:pb-20 overflow-hidden">
      <Container>
        {/* Top Metadata & Breadcrumb Bar */}
        {(breadcrumbs.length > 0 || imageCaption) && (
          <div className="mb-8 md:mb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4">
              {breadcrumbs.length > 0 && (
                <nav aria-label="Breadcrumb">
                  <ol className="flex flex-wrap items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-mist">
                    {breadcrumbs.map((crumb, index) => {
                      const isLast = index === breadcrumbs.length - 1;
                      return (
                        <li key={crumb.label} className="inline-flex items-center gap-2">
                          {crumb.to && !isLast ? (
                            <Link
                              to={crumb.to}
                              className="hover:text-espresso transition-colors py-1"
                            >
                              {crumb.label}
                            </Link>
                          ) : (
                            <span
                              aria-current={isLast ? 'page' : undefined}
                              className="text-espresso font-medium"
                            >
                              {crumb.label}
                            </span>
                          )}
                          {!isLast && (
                            <ChevronRight className="w-3.5 h-3.5 text-mist/60" aria-hidden="true" />
                          )}
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              )}

              {imageCaption && (
                <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-mist">
                  {imageCaption}
                </p>
              )}
            </div>

            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="origin-left h-px w-full bg-espresso/12"
            />
          </div>
        )}

        {/* Monumental Typography Zone */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            {eyebrow && (
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="flex items-center gap-3 mb-5"
              >
                <span aria-hidden="true" className="h-px w-7 bg-caramel" />
                <Eyebrow>{eyebrow}</Eyebrow>
              </motion.div>
            )}

            <h1
              aria-label={String(title || '')}
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] xl:text-[5rem] font-light tracking-[-0.03em] text-espresso leading-[1.01]"
            >
              {titleWords.map((word, index) => (
                <span key={`${word}-${index}`} className="inline">
                  <span
                    aria-hidden="true"
                    className="inline-block overflow-hidden align-bottom pb-[0.08em]"
                  >
                    <motion.span
                      className="inline-block"
                      initial={shouldReduceMotion ? { opacity: 0 } : { y: '110%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.3 : 0.75,
                        delay: shouldReduceMotion ? 0 : 0.1 + index * 0.045,
                        ease: EASE,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {index < titleWords.length - 1 ? ' ' : ''}
                </span>
              ))}
            </h1>
          </div>

          {description && (
            <motion.p
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.3 : 0.75,
                delay: shouldReduceMotion ? 0 : 0.28,
                ease: EASE,
              }}
              className="lg:col-span-4 text-sm sm:text-base text-mist font-light leading-relaxed lg:pb-2"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* Full-Clarity Panoramic Architectural Frame */}
        {image && (
          <motion.figure
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.3 : 0.9,
              delay: shouldReduceMotion ? 0 : 0.25,
              ease: EASE,
            }}
            className="mt-10 md:mt-14"
          >
            <div className="group relative aspect-[16/10] sm:aspect-[21/9] lg:aspect-[24/9] w-full overflow-hidden rounded-sm border border-espresso/10 bg-sand/40">
              <motion.img
                src={image.src}
                alt={image.alt}
                decoding="async"
                initial={shouldReduceMotion ? {} : { scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
              />
            </div>
          </motion.figure>
        )}
      </Container>
    </section>
  );
}
