import { faqs } from '../../../data/faqs';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Accordion } from '../../../components/ui/Accordion';
import { Reveal } from '../../../components/motion/Reveal';

export function FaqSection() {
  return (
    <Section tone="sand" bordered>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="QUESTIONS"
              title="Frequently asked."
              subtitle="Practical notes about our coffees, private events, subscriptions, and weekend workshops."
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

