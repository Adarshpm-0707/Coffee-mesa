import { useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { navLinks, navCta } from '../../data/navLinks';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

const ease = [0.22, 1, 0.36, 1];

export function MobileMenu({ isOpen, onClose, triggerRef }) {
  const shouldReduceMotion = useReducedMotion();
  const panelRef = useRef(null);
  const { pathname } = useLocation();
  const firstPathname = useRef(pathname);

  // Close on route change
  useEffect(() => {
    if (firstPathname.current !== pathname) {
      firstPathname.current = pathname;
      if (isOpen) onClose();
    }
  }, [pathname, isOpen, onClose]);

  // Escape key, focus first link, trap focus, lock body scroll, restore focus to trigger on close
  useEffect(() => {
    if (!isOpen) return undefined;

    const trigger = triggerRef?.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector('a[href]')?.focus();
    }, 80);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panelRef.current) return;

      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop (sits under the navbar so the Menu button stays visible) */}
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-espresso/40 backdrop-blur-[2px] lg:hidden"
          />

          {/* Dropdown card */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -12, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, scale: 0.97 }
            }
            transition={{ duration: shouldReduceMotion ? 0.2 : 0.4, ease }}
            style={{ transformOrigin: 'top right' }}
            className="fixed left-3 right-3 top-[84px] z-50 overflow-hidden rounded-3xl border border-cream/10 bg-espresso text-cream shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:left-auto sm:right-4 sm:w-[380px] lg:hidden"
          >
            {/* Ambient glow */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sand/10 blur-[80px]" />
            </div>

            <nav aria-label="Mobile Navigation" className="relative px-3 pb-2 pt-3">
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.2 : 0.5,
                      delay: shouldReduceMotion ? 0 : 0.08 + i * 0.05,
                      ease,
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={onClose}
                      className="focus-visible:outline-none"
                    >
                      {({ isActive }) => (
                        <span
                          className={cn(
                            'group flex min-h-[52px] items-center gap-4 rounded-2xl px-4 py-3 transition-colors duration-200 focus-visible:ring-1 focus-visible:ring-caramel',
                            isActive ? 'bg-cream/10' : 'hover:bg-cream/5'
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'w-5 font-sans text-[10px] tracking-[0.2em] transition-colors',
                              isActive ? 'text-sand' : 'text-cream/35'
                            )}
                          >
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={cn(
                              'font-display text-2xl font-light tracking-[-0.01em] transition-colors',
                              isActive ? 'text-cream' : 'text-cream/65 group-hover:text-cream'
                            )}
                          >
                            {link.label}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className={cn(
                              'ml-auto h-4 w-4 transition-all duration-300',
                              isActive
                                ? 'text-sand opacity-100'
                                : 'translate-y-1 -translate-x-1 text-cream opacity-0 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-60'
                            )}
                          />
                        </span>
                      )}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* CTA */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.5,
                delay: shouldReduceMotion ? 0 : 0.1 + navLinks.length * 0.05,
                ease,
              }}
              className="relative border-t border-cream/10 p-3"
            >
              <Button
                to={navCta.to}
                variant="light"
                size="md"
                fullWidth
                className="justify-center rounded-full"
                onClick={onClose}
              >
                {navCta.label}
              </Button>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
