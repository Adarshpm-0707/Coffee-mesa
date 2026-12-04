import { processSection } from '../../../data/services';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { Stagger, StaggerItem } from '../../../components/motion/Stagger';

export function HowItWorksSection() {
  return (
    <Section tone="sand" bordered>
      <Container>
        <Reveal className="mb-12 md:mb-16">
          <SectionHeading
            eyebrow={processSection.eyebrow}
            title={processSection.title}
            subtitle={processSection.subtitle}
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 border border-espresso/12 bg-cream divide-y md:divide-y-0 md:divide-x divide-espresso/12">
          {processSection.steps.map((item) => (
            <StaggerItem key={item.step} className="p-8 sm:p-10">
              <p className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] text-caramel leading-none mb-5">
                {item.step}
              </p>
              <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-espresso leading-tight mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-mist leading-relaxed">
                {item.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

