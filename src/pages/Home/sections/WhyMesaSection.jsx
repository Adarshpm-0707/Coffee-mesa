import { Coffee, Flame, MapPin } from 'lucide-react';
import { siteConfig } from '../../../data/siteConfig';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { Stagger, StaggerItem } from '../../../components/motion/Stagger';

const pillarIcons = {
  MapPin,
  Flame,
  Coffee,
};

export function WhyMesaSection() {
  const { whyMesa } = siteConfig.homeContent;

  return (
    <Section tone="cream" bordered>
      <Container>
        <Reveal className="mb-14 md:mb-16">
          <SectionHeading
            eyebrow={whyMesa.eyebrow}
            title={whyMesa.title}
            subtitle={whyMesa.subtitle}
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 border border-espresso/12 divide-y md:divide-y-0 md:divide-x divide-espresso/12">
          {whyMesa.pillars.map((pillar) => {
            const Icon = pillarIcons[pillar.icon] || Coffee;
            return (
              <StaggerItem key={pillar.id} className="p-8 sm:p-10 bg-cream">
                <div className="w-11 h-11 border border-espresso/15 flex items-center justify-center text-caramel mb-6">
                  <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-espresso leading-tight mb-3">
                  {pillar.title}
                </h3>
                <p className="text-sm text-mist leading-relaxed">
                  {pillar.description}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}

