import { Container } from '../ui/Container';
import { Eyebrow } from '../ui/Eyebrow';
import { Button } from '../ui/Button';
import { Reveal } from '../motion/Reveal';

export function CTASection({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}) {
  return (
    <section className="bg-espresso text-cream py-20 md:py-28 lg:py-32 border-t border-cream/10">
      <Container>
        <Reveal className="max-w-3xl mx-auto text-center">
          {eyebrow && (
            <Eyebrow tone="cream" className="mb-4 text-caramel">
              {eyebrow}
            </Eyebrow>
          )}
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-light tracking-[-0.025em] text-cream leading-[1.08]">
            {title}
          </h2>
          {description && (
            <p className="mt-5 text-sm sm:text-base text-cream/75 leading-relaxed max-w-xl mx-auto">
              {description}
            </p>
          )}

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            {primaryCta && (
              <Button to={primaryCta.to} variant="light" size="lg">
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button to={secondaryCta.to} variant="outline-light" size="lg">
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

