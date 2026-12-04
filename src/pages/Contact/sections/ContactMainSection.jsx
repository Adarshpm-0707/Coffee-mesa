import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../../../data/siteConfig';
import { useFormValidation } from '../../../hooks/useFormValidation';
import { Container } from '../../../components/ui/Container';
import { Eyebrow } from '../../../components/ui/Eyebrow';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Button } from '../../../components/ui/Button';
import { cn } from '../../../utils/cn';

const EASE = [0.22, 1, 0.36, 1];

const initialValues = {
  name: '',
  email: '',
  phone: '',
  subject: siteConfig.contactContent.subjects[0],
  message: '',
};

function validateContact(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (values.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.subject) {
    errors.subject = 'Please select a topic for your enquiry.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }
  return errors;
}

export function ContactMainSection() {
  const { contactContent, contact, hours, socials } = siteConfig;
  const shouldReduceMotion = useReducedMotion();
  const {
    values,
    errors,
    isSubmitting,
    isSubmitted,
    handleChange,
    handleInputEvent,
    handleSubmit,
    resetForm,
  } = useFormValidation(initialValues, validateContact);

  return (
    <section className="bg-cream pt-28 md:pt-36 pb-20 md:pb-28">
      <Container>
        {/* Minimal Breadcrumb Bar */}
        <nav aria-label="Breadcrumb" className="mb-10 pb-4 border-b border-espresso/12">
          <ol className="flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.22em] text-mist">
            <li>
              <Link to="/" className="hover:text-espresso transition-colors py-1">
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="w-3.5 h-3.5 text-mist/60" aria-hidden="true" />
            </li>
            <li aria-current="page" className="text-espresso font-medium">
              Contact Us
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left 5 Columns: Editorial Title + Clean Contact Ledger */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.25 : 0.7, ease: EASE }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span aria-hidden="true" className="h-px w-7 bg-caramel" />
                <Eyebrow>{contactContent.header.eyebrow}</Eyebrow>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-light tracking-[-0.03em] text-espresso leading-[1.03]">
                {contactContent.header.title}
              </h1>
              <p className="mt-5 text-sm sm:text-base text-mist font-light leading-relaxed max-w-md">
                {contactContent.header.description}
              </p>
            </div>

            {/* Structured Contact Details Ledger */}
            <dl className="border-y border-espresso/12 divide-y divide-espresso/12 text-sm">
              <div className="py-5 flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-6">
                <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-caramel shrink-0 pt-0.5">
                  Visit
                </dt>
                <dd className="sm:text-right text-espresso space-y-2">
                  <address className="not-italic leading-relaxed">
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                  </address>
                  <a
                    href={contact.directionsUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 font-sans text-[11px] uppercase tracking-[0.18em] text-mist hover:text-espresso transition-colors"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-5 flex flex-col sm:flex-row sm:justify-between gap-2 sm:gap-6">
                <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-caramel shrink-0 pt-0.5">
                  Direct
                </dt>
                <dd className="sm:text-right flex flex-col sm:items-end gap-1.5">
                  <a
                    href={contact.phoneHref}
                    className="text-espresso hover:text-caramel transition-colors"
                  >
                    {contact.phone}
                  </a>
                  <a
                    href={contact.emailHref}
                    className="text-espresso hover:text-caramel transition-colors"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>

              <div className="py-5 space-y-3">
                <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-caramel">
                  Hours
                </dt>
                <dd>
                  <ul className="space-y-2">
                    {hours.map((entry) => (
                      <li
                        key={entry.days}
                        className="flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <span className="text-mist">{entry.days}</span>
                        <span className="text-espresso font-medium tabular-nums">
                          {entry.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>

              <div className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <dt className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-caramel">
                  Social
                </dt>
                <dd className="flex flex-wrap items-center gap-4">
                  {socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-espresso hover:text-caramel transition-colors py-1"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3 h-3 text-caramel" aria-hidden="true" />
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right 6 Columns: Clean Architectural Form Card */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.25 : 0.75,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: EASE,
            }}
            className="lg:col-span-6 lg:col-start-7 border border-espresso/12 bg-sand/30 p-6 sm:p-10 lg:p-12"
          >
            <div className="pb-6 mb-7 border-b border-espresso/12">
              <h2 className="font-display text-2xl sm:text-3xl font-light tracking-[-0.02em] text-espresso">
                {contactContent.formTitle}
              </h2>
              <p className="mt-2 text-sm text-mist font-light leading-relaxed">
                {contactContent.formDescription}
              </p>
            </div>

            {isSubmitted ? (
              <div
                role="status"
                className="border border-caramel/45 bg-cream p-7 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3 text-espresso">
                  <CheckCircle2 className="w-5 h-5 text-caramel shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-2xl font-normal tracking-[-0.015em]">
                    {contactContent.successTitle}
                  </h3>
                </div>
                <p className="text-sm text-mist leading-relaxed">
                  {contactContent.successMessage}
                </p>
                <div className="pt-2">
                  <Button type="button" variant="outline" size="sm" onClick={resetForm}>
                    Send another enquiry
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit()} noValidate className="space-y-6">
                {/* Interactive Topic Pill Selector */}
                <div>
                  <span className="block font-sans text-xs font-medium uppercase tracking-[0.2em] text-espresso mb-3">
                    Enquiry Topic <span className="text-caramel">*</span>
                  </span>
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Enquiry topic">
                    {contactContent.subjects.map((topic) => {
                      const active = values.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={active}
                          onClick={() => handleChange('subject', topic)}
                          className={cn(
                            'min-h-[44px] px-4 py-2 border font-sans text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-caramel',
                            active
                              ? 'border-espresso bg-espresso text-cream'
                              : 'border-espresso/15 bg-cream text-espresso hover:border-espresso/40'
                          )}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs text-red-700 font-sans">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input
                    label="Full Name"
                    name="name"
                    value={values.name}
                    onChange={handleInputEvent}
                    placeholder="Aditi Nair"
                    autoComplete="name"
                    error={errors.name}
                    inputClassName="bg-cream"
                    required
                  />
                  <Input
                    label="Email Address"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleInputEvent}
                    placeholder="aditi@example.com"
                    autoComplete="email"
                    error={errors.email}
                    inputClassName="bg-cream"
                    required
                  />
                </div>

                <Input
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={values.phone}
                  onChange={handleInputEvent}
                  placeholder="+91 98470 00000"
                  autoComplete="tel"
                  error={errors.phone}
                  inputClassName="bg-cream"
                  required
                />

                <Textarea
                  label="Message"
                  name="message"
                  value={values.message}
                  onChange={handleInputEvent}
                  placeholder="Share your preferred date, guest count, or question..."
                  rows={4}
                  error={errors.message}
                  textareaClassName="bg-cream"
                  required
                />

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    disabled={isSubmitting}
                    className="group justify-between"
                  >
                    <span>{isSubmitting ? 'Sending message...' : 'Send Message'}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
