import { values } from '../../../data/team';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { Stagger, StaggerItem } from '../../../components/motion/Stagger';

export function ValuesSection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <Reveal>
            <SectionHeading eyebrow={values.eyebrow} title={values.title} />
          </Reveal>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 border border-espresso/12 divide-y md:divide-y-0">
          {values.items.map((value, index) => (
            <StaggerItem
              key={value.id}
              className="group relative p-8 sm:p-10 lg:p-12 border-espresso/12 md:border-b md:odd:border-r md:[&:nth-last-child(-n+2)]:border-b-0 hover:bg-sand/30 transition-colors duration-300"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <p className="font-display text-3xl font-light tracking-[-0.02em] text-caramel tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-espresso/20 group-hover:w-14 group-hover:bg-caramel transition-all duration-300"
                />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-normal tracking-[-0.015em] text-espresso leading-snug mb-3">
                {value.title}
              </h3>
              <p className="text-sm sm:text-base text-mist leading-relaxed font-light max-w-md">
                {value.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
