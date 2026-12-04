import { testimonials } from '../../../data/testimonials';
import { siteConfig } from '../../../data/siteConfig';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { Stagger, StaggerItem } from '../../../components/motion/Stagger';
import { TestimonialCard } from '../../../components/common/TestimonialCard';

export function TestimonialsSection() {
  const { testimonialsSection } = siteConfig.homeContent;

  return (
    <Section tone="cream" bordered>
      <Container>
        <Reveal className="mb-12 md:mb-16">
          <SectionHeading
            eyebrow={testimonialsSection.eyebrow}
            title={testimonialsSection.title}
            subtitle={testimonialsSection.subtitle}
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial) => (
            <StaggerItem key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

