import { Clock, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../../../data/siteConfig';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Button } from '../../../components/ui/Button';
import { Reveal } from '../../../components/motion/Reveal';

export function HoursLocationSection() {
  const { hoursLocationSection } = siteConfig.homeContent;
  const { contact, hours } = siteConfig;

  return (
    <Section tone="sand" bordered>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow={hoursLocationSection.eyebrow}
              title={hoursLocationSection.title}
              subtitle={hoursLocationSection.subtitle}
            />
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button to={hoursLocationSection.ctaTo} variant="primary" size="md">
                {hoursLocationSection.ctaLabel}
              </Button>
              <Button
                href={contact.directionsUrl}
                target="_blank"
                rel="noreferrer noopener"
                variant="outline"
                size="md"
              >
                Directions
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 border border-espresso/12 bg-cream divide-y sm:divide-y-0 sm:divide-x divide-espresso/12">
              <div className="p-7 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5 text-caramel">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-espresso">
                    Opening Hours
                  </h3>
                </div>
                <ul className="space-y-4">
                  {hours.map((entry) => (
                    <li
                      key={entry.days}
                      className="pb-3 border-b border-espresso/10 last:border-b-0 last:pb-0"
                    >
                      <p className="text-xs uppercase tracking-[0.16em] text-mist">
                        {entry.days}
                      </p>
                      <p className="mt-1 font-display text-lg font-normal text-espresso">{entry.time}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-7 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5 text-caramel">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <h3 className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-espresso">
                    Roastery & Cafe
                  </h3>
                </div>
                <address className="not-italic text-sm sm:text-base text-espresso leading-relaxed space-y-4">
                  <p>
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                  </p>
                  <div className="pt-2 border-t border-espresso/10 space-y-1.5 text-sm">
                    <p className="flex items-center gap-2 text-mist">
                      <Phone className="w-3.5 h-3.5 text-caramel shrink-0" aria-hidden="true" />
                      <a href={contact.phoneHref} className="hover:text-espresso transition-colors">
                        {contact.phone}
                      </a>
                    </p>
                    <p>
                      <a
                        href={contact.emailHref}
                        className="text-espresso hover:text-caramel transition-colors"
                      >
                        {contact.email}
                      </a>
                    </p>
                  </div>
                </address>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

