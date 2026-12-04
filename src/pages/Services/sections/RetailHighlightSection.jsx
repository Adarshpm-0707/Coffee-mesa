import { Check } from 'lucide-react';
import { retailHighlight } from '../../../data/services';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Button } from '../../../components/ui/Button';
import { Reveal } from '../../../components/motion/Reveal';
import { ImageWithZoom } from '../../../components/common/ImageWithZoom';

export function RetailHighlightSection() {
  return (
    <Section tone="cream" bordered>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <ImageWithZoom
              src={retailHighlight.image.src}
              alt={retailHighlight.image.alt}
              aspectClassName="aspect-[4/3]"
              className="border border-espresso/10"
            />
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <SectionHeading
              eyebrow={retailHighlight.eyebrow}
              title={retailHighlight.title}
              subtitle={retailHighlight.description}
            />

            <ul className="mt-7 space-y-3 border-t border-espresso/10 pt-6">
              {retailHighlight.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-espresso/85">
                  <Check className="w-4 h-4 text-caramel shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button to={retailHighlight.ctaTo} variant="primary" size="md">
                {retailHighlight.ctaLabel}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

