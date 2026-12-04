import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Facebook,
  Instagram,
  Twitter,
} from 'lucide-react';
import { navLinks } from '../../data/navLinks';
import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';

const socialIcons = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
};

export function Footer() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setEmailError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }

    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="relative bg-espresso text-cream border-t border-cream/10 overflow-hidden">
      <Container>
        {/* Top Band: Editorial Brand Blurb + Featured Newsletter */}
        <div className="py-12 sm:py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center lg:items-end border-b border-cream/10">
          <div className="lg:col-span-6 space-y-4 text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[1px] w-7 bg-caramel" />
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-caramel">
                {siteConfig.brand.eyebrow}
              </span>
              <span aria-hidden="true" className="h-[1px] w-7 bg-caramel lg:hidden" />
            </div>
            <p className="font-display text-2xl sm:text-3xl font-light text-cream/95 leading-snug max-w-lg">
              {siteConfig.brand.footerBlurb}
            </p>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 w-full max-w-md mx-auto lg:max-w-none lg:mx-0 text-center lg:text-left">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-caramel mb-2.5">
              {siteConfig.footer.newsletterTitle}
            </h2>
            <p className="text-sm text-cream/70 leading-relaxed mb-5">
              {siteConfig.footer.newsletterDescription}
            </p>

            {subscribed ? (
              <div
                role="status"
                className="flex items-center justify-center lg:justify-start gap-3 rounded-full border border-caramel/40 bg-roast/50 px-5 py-3.5 text-sm text-cream"
              >
                <span className="w-6 h-6 rounded-full bg-caramel text-espresso flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>{siteConfig.footer.newsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="space-y-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <div className="flex items-center rounded-full border border-cream/20 bg-cream/5 p-1.5 focus-within:border-caramel transition-colors">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder={siteConfig.footer.newsletterPlaceholder}
                    aria-invalid={Boolean(emailError)}
                    className="w-full min-w-0 min-h-[44px] px-4 bg-transparent text-sm text-cream placeholder:text-cream/45 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label={siteConfig.footer.newsletterButton}
                    className="min-h-[44px] px-4 sm:px-5 rounded-full bg-cream text-espresso hover:bg-caramel hover:text-cream transition-colors inline-flex items-center justify-center gap-2 text-xs font-sans font-medium uppercase tracking-[0.16em] shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
                  >
                    <span className="hidden min-[380px]:inline">
                      {siteConfig.footer.newsletterButton}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {emailError && (
                  <p role="alert" className="text-xs text-caramel text-center lg:text-left lg:pl-4">
                    {emailError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Middle Band: Centralized Two-Side Mobile Stack -> Balanced 3-Column Utility Grid */}
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12">
          {/* Column 1: Quick Links */}
          <div className="md:col-span-3 text-center md:text-left">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-caramel mb-4 md:mb-5">
              {siteConfig.footer.quickLinksTitle}
            </h2>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-6 gap-y-1 max-w-xs mx-auto md:max-w-none md:mx-0">
              {navLinks.map((link) => (
                <li key={link.to} className="flex justify-center md:justify-start">
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 min-h-[44px] md:min-h-[38px] px-2 md:px-0 text-sm text-cream/80 hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel rounded-sm"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="hidden md:inline-block w-3.5 h-3.5 text-caramel opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Opening Hours (Two-Side Alignment across all widths) */}
          <div className="md:col-span-5">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-caramel mb-4 md:mb-5 text-center md:text-left">
              {siteConfig.footer.hoursTitle}
            </h2>
            <ul className="max-w-md mx-auto md:max-w-none md:mx-0 divide-y divide-cream/10 border-y border-cream/10">
              {siteConfig.hours.map((entry) => (
                <li
                  key={entry.days}
                  className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm md:text-xs lg:text-sm"
                >
                  <span className="text-cream/65 text-left">{entry.days}</span>
                  <span className="text-cream/90 font-medium text-right whitespace-nowrap tabular-nums">
                    {entry.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Socials */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start justify-between gap-6 text-center md:text-left">
            <div className="w-full">
              <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-caramel mb-4 md:mb-5">
                {siteConfig.footer.contactTitle}
              </h2>
              <address className="not-italic text-sm md:text-xs lg:text-sm text-cream/80 space-y-2 leading-relaxed">
                <p>
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </p>
                <div className="pt-1 flex flex-col items-center md:items-start gap-0.5">
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="inline-flex items-center min-h-[38px] hover:text-caramel transition-colors"
                  >
                    {siteConfig.contact.phone}
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="inline-flex items-center min-h-[38px] hover:text-caramel transition-colors"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </address>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-3 pt-1">
              {siteConfig.socials.map((social) => {
                const Icon = socialIcons[social.id] || Instagram;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${siteConfig.brand.name} on ${social.label}`}
                    className="min-h-[44px] min-w-[44px] rounded-full flex items-center justify-center border border-cream/20 text-cream/80 hover:border-caramel hover:bg-caramel hover:text-espresso transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Monumental Signature Brand Wordmark */}
        <div className="pt-4 pb-8 md:pb-12 border-t border-cream/10 text-center">
          <Link
            to="/"
            aria-label={`${siteConfig.brand.name} — Home`}
            className="inline-block font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.24em] pl-[0.24em] font-light text-cream/90 hover:text-cream transition-colors py-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel rounded-md"
          >
            {siteConfig.brand.wordmark}
          </Link>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="py-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/60 text-center sm:text-left">
          <p>{siteConfig.brand.copyright}</p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center min-h-[44px] gap-2 uppercase tracking-[0.2em] text-cream/70 hover:text-caramel transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel rounded-full px-3 py-1.5"
          >
            <span>Back to top</span>
            <span className="w-7 h-7 rounded-full border border-cream/20 group-hover:border-caramel flex items-center justify-center transition-colors">
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>
      </Container>
    </footer>
  );
}
