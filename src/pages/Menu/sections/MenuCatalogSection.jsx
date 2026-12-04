import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  menuCategories,
  menuCategoryDetails,
  menuFilterTags,
  menuItems,
} from '../../../data/menu';
import { Container } from '../../../components/ui/Container';
import { Tabs } from '../../../components/ui/Tabs';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../utils/cn';

const EASE = [0.22, 1, 0.36, 1];

export function MenuCatalogSection() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]);
  const [activeTag, setActiveTag] = useState('All');
  const shouldReduceMotion = useReducedMotion();

  const categoryIndex = menuCategories.indexOf(activeCategory);
  const categoryDetail = menuCategoryDetails[activeCategory];

  const categoryItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  const filteredItems =
    activeTag === 'All'
      ? categoryItems
      : categoryItems.filter((item) => item.tags && item.tags.includes(activeTag));

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveTag('All');
  };

  return (
    <section className="bg-cream">
      {/* Sticky Category + Dietary Filter Bar */}
      <div className="sticky top-[72px] md:top-20 z-30 bg-cream/95 backdrop-blur-md border-b border-espresso/12">
        <Container>
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 lg:gap-6">
            <Tabs
              tabs={menuCategories}
              activeTab={activeCategory}
              onChange={handleCategoryChange}
              ariaLabel="Menu categories"
              className="border-b-0 flex-1"
            />

            <div
              role="group"
              aria-label="Filter offerings by tag"
              className="flex items-center gap-2 pb-3 lg:pb-0 overflow-x-auto no-scrollbar shrink-0"
            >
              {menuFilterTags.map((tag) => {
                const selected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTag(tag)}
                    className={cn(
                      'shrink-0 min-h-[44px] px-4 py-2 border rounded-full font-sans text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
                      selected
                        ? 'border-espresso bg-espresso text-cream'
                        : 'border-espresso/15 bg-transparent text-mist hover:border-espresso/40 hover:text-espresso'
                    )}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </div>

      {/* Asymmetric Editorial Split: Sticky Category Visual Stage + Ledger Items */}
      <div className="py-14 md:py-20 lg:py-24">
        <Container>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${activeTag}`}
              role="tabpanel"
              aria-label={activeCategory}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{
                duration: shouldReduceMotion ? 0.18 : 0.3,
                ease: EASE,
              }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
            >
              {/* Left Sticky Category Spotlight */}
              {categoryDetail && (
                <aside className="lg:col-span-4 lg:sticky lg:top-40">
                  <div className="border border-espresso/12 bg-sand/30 p-3 sm:p-4">
                    <div className="relative aspect-[4/3] lg:aspect-[3/4] overflow-hidden bg-sand/60">
                      <motion.img
                        key={categoryDetail.image.src}
                        src={categoryDetail.image.src}
                        alt={categoryDetail.image.alt}
                        decoding="async"
                        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: shouldReduceMotion ? 0.2 : 0.55, ease: EASE }}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="pt-5 pb-2 px-1 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-caramel">
                          {String(categoryIndex + 1).padStart(2, '0')} /{' '}
                          {String(menuCategories.length).padStart(2, '0')} ·{' '}
                          {categoryDetail.eyebrow}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-light tracking-[-0.02em] text-espresso">
                        {activeCategory}
                      </h2>
                      <p className="text-sm text-mist leading-relaxed font-light">
                        {categoryDetail.tastingNote}
                      </p>
                      <p className="pt-3 border-t border-espresso/12 font-sans text-[11px] uppercase tracking-[0.18em] text-espresso/75">
                        {categoryDetail.brewNote}
                      </p>
                    </div>
                  </div>
                </aside>
              )}

              {/* Right Menu Ledger */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-espresso/15 pb-5 mb-2">
                  <div>
                    <span className="font-sans text-[11px] uppercase tracking-[0.22em] text-caramel block mb-1">
                      Curated Selection
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] text-espresso">
                      {activeCategory}
                      {activeTag !== 'All' && (
                        <span className="text-mist font-light"> · {activeTag}</span>
                      )}
                    </h3>
                  </div>

                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-mist tabular-nums">
                    {filteredItems.length}{' '}
                    {filteredItems.length === 1 ? 'Offering' : 'Offerings'}
                  </span>
                </div>

                {filteredItems.length === 0 ? (
                  <div className="py-16 border-b border-espresso/12 text-center space-y-4">
                    <p className="text-base text-mist">
                      No {activeTag.toLowerCase()} offerings listed under {activeCategory}.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTag('All')}
                    >
                      Show all {activeCategory}
                    </Button>
                  </div>
                ) : (
                  <ul className="divide-y divide-espresso/12 border-b border-espresso/12">
                    {filteredItems.map((item, idx) => (
                      <li
                        key={item.id}
                        className="group py-6 sm:py-7 px-3 sm:px-5 -mx-3 sm:-mx-5 hover:bg-sand/25 transition-colors duration-200"
                      >
                        <div className="flex items-start justify-between gap-4 sm:gap-6">
                          <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                            <span
                              aria-hidden="true"
                              className="hidden sm:inline-block pt-1.5 font-sans text-[11px] font-medium tracking-[0.2em] text-mist/70 tabular-nums shrink-0"
                            >
                              {String(idx + 1).padStart(2, '0')}
                            </span>

                            <div className="space-y-2 min-w-0">
                              <div className="flex flex-wrap items-center gap-2.5">
                                <h4 className="font-display text-2xl sm:text-[26px] font-normal tracking-[-0.015em] text-espresso leading-snug group-hover:text-roast transition-colors">
                                  {item.name}
                                </h4>
                                {item.tags &&
                                  item.tags.map((tag) => (
                                    <Badge key={tag}>{tag}</Badge>
                                  ))}
                              </div>

                              <p className="text-sm sm:text-[15px] text-mist leading-relaxed font-light max-w-xl">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <span className="font-display text-xl sm:text-2xl font-light text-espresso tabular-nums shrink-0 pt-0.5">
                            ₹{item.price}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </div>
    </section>
  );
}
