import { siteConfig } from '../../../data/siteConfig';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';

export function MapSection() {
  const { contactContent, contact } = siteConfig;

  return (
    <Section tone="sand" spacing="compact" bordered>
      <Container>
        <Reveal className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionHeading
            eyebrow="LOCATION"
            title={contactContent.mapTitle}
            subtitle={contactContent.mapDescription}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border border-espresso/15 bg-sand overflow-hidden">
            <iframe
              title="Mesa Coffee Kannur Location Map"
              src={contact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[360px] sm:h-[440px] border-0 grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

