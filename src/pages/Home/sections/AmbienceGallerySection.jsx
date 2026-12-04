import { images } from '../../../data/images';
import { siteConfig } from '../../../data/siteConfig';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { ImageWithZoom } from '../../../components/common/ImageWithZoom';

export function AmbienceGallerySection() {
  const { ambienceSection } = siteConfig.homeContent;
  const gallery = images.ambience;

  return (
    <Section tone="sand" bordered>
      <Container>
        <Reveal className="mb-12 md:mb-16">
          <SectionHeading
            eyebrow={ambienceSection.eyebrow}
            title={ambienceSection.title}
            subtitle={ambienceSection.subtitle}
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Primary tall architectural frame */}
          <Reveal className="sm:col-span-2 lg:col-span-6 lg:row-span-2">
            <figure className="h-full flex flex-col">
              <ImageWithZoom
                src={gallery[0].src}
                alt={gallery[0].alt}
                aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[520px]"
                className="border border-espresso/10 flex-1"
              />
              <figcaption className="mt-2.5 font-sans text-xs uppercase tracking-[0.18em] text-mist">
                {gallery[0].caption}
              </figcaption>
            </figure>
          </Reveal>

          {gallery.slice(1).map((item, idx) => (
            <Reveal key={item.id} delay={0.06 * (idx + 1)} className="lg:col-span-3">
              <figure>
                <ImageWithZoom
                  src={item.src}
                  alt={item.alt}
                  aspectClassName="aspect-[4/3]"
                  className="border border-espresso/10"
                />
                <figcaption className="mt-2.5 font-sans text-xs uppercase tracking-[0.18em] text-mist">
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

