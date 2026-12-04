import { ourStory } from '../../../data/team';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { ImageWithZoom } from '../../../components/common/ImageWithZoom';

export function OurStorySection() {
  const [leadParagraph, ...supportingParagraphs] = ourStory.paragraphs;

  return (
    <Section tone="cream">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <SectionHeading eyebrow={ourStory.eyebrow} title={ourStory.title} />

            <div className="h-px w-14 bg-caramel" aria-hidden="true" />

            {leadParagraph && (
              <p className="font-display text-xl sm:text-2xl font-light text-espresso leading-snug tracking-[-0.015em]">
                {leadParagraph}
              </p>
            )}
          </Reveal>

          {/* Right Narrative + Framed Roastery Image */}
          <div className="lg:col-span-6 lg:col-start-7 space-y-10">
            <Reveal delay={0.1}>
              <div className="border border-espresso/12 bg-sand/25 p-2.5 sm:p-3">
                <ImageWithZoom
                  src={ourStory.image.src}
                  alt={ourStory.image.alt}
                  aspectClassName="aspect-[16/11]"
                />
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="space-y-5 text-sm sm:text-base text-mist leading-relaxed font-light border-t border-espresso/12 pt-8">
                {supportingParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
