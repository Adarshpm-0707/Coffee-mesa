import { siteConfig } from '../../data/siteConfig';
import { Container } from '../../components/ui/Container';
import { Eyebrow } from '../../components/ui/Eyebrow';
import { Button } from '../../components/ui/Button';
import { Reveal } from '../../components/motion/Reveal';
import { PageMeta } from '../../components/common/PageHeader';

export default function NotFound() {
  const { notFoundContent } = siteConfig;

  return (
    <>
      <PageMeta
        title={siteConfig.pageMeta.notFound.title}
        description={siteConfig.pageMeta.notFound.description}
      />
      <section className="min-h-[78vh] flex items-center pt-28 pb-20 bg-cream">
        <Container>
          <Reveal className="max-w-xl">
            <Eyebrow className="mb-4">{notFoundContent.eyebrow}</Eyebrow>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-light tracking-[-0.025em] text-espresso leading-[1.06]">
              {notFoundContent.title}
            </h1>
            <p className="mt-5 text-base text-mist leading-relaxed">
              {notFoundContent.description}
            </p>
            <div className="mt-9">
              <Button to="/" variant="primary" size="lg">
                {notFoundContent.ctaLabel}
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

