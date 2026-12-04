import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks, navCta } from '../../data/navLinks';
import { siteConfig } from '../../data/siteConfig';
import { useScrolled } from '../../hooks/useScrolled';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MobileMenu } from './MobileMenu';
import { cn } from '../../utils/cn';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef(null);
  const scrolled = useScrolled(40);
  const { pathname } = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const isOverDarkHero = pathname === '/' && !scrolled;

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-cream/95 backdrop-blur-md border-b border-espresso/10 text-espresso'
            : isOverDarkHero
            ? 'bg-transparent border-b border-transparent text-cream'
            : 'bg-transparent border-b border-transparent text-espresso'
        )}
      >
        <Container>
          <div className="h-[72px] md:h-20 flex items-center justify-between gap-6">
            <Link
              to="/"
              aria-label={`${siteConfig.brand.name} — Home`}
              className={cn(
                'font-display text-2xl sm:text-[26px] tracking-[0.26em] font-medium transition-colors py-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
                isOverDarkHero ? 'text-cream' : 'text-espresso'
              )}
            >
              {siteConfig.brand.wordmark}
            </Link>

            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className="relative group py-2.5 min-h-[44px] flex items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={cn(
                          'font-sans text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-200',
                          isOverDarkHero
                            ? isActive
                              ? 'text-cream'
                              : 'text-cream/80 group-hover:text-cream'
                            : isActive
                            ? 'text-espresso'
                            : 'text-mist group-hover:text-espresso'
                        )}
                      >
                        {link.label}
                      </span>

                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute left-0 right-0 bottom-1.5 h-[1px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300',
                            isOverDarkHero ? 'bg-cream/80' : 'bg-espresso/70'
                          )}
                        />
                      )}

                      {isActive && (
                        <motion.span
                          layoutId={shouldReduceMotion ? undefined : 'navbar-active-underline'}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute left-0 right-0 bottom-1.5 h-[1.5px]',
                            isOverDarkHero ? 'bg-cream' : 'bg-espresso'
                          )}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:flex items-center">
              <Button
                to={navCta.to}
                variant={isOverDarkHero ? 'outline-light' : 'outline'}
                size="sm"
              >
                {navCta.label}
              </Button>
            </div>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={cn(
                'lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center border transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
                isOverDarkHero
                  ? 'border-cream/35 text-cream hover:bg-cream hover:text-espresso'
                  : 'border-espresso/20 text-espresso hover:bg-espresso hover:text-cream'
              )}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        triggerRef={triggerRef}
      />
    </>
  );
}
