import { siteConfig } from '../../data/siteConfig';
import { PageMeta } from '../../components/common/PageHeader';
import { HeroSection } from './sections/HeroSection';
import { StoryStripSection } from './sections/StoryStripSection';
import { SignatureDrinksSection } from './sections/SignatureDrinksSection';
import { WhyMesaSection } from './sections/WhyMesaSection';
import { AmbienceGallerySection } from './sections/AmbienceGallerySection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { FinalCTASection } from './sections/FinalCTASection';

export default function Home() {
  return (
    <>
      <PageMeta
        title={siteConfig.pageMeta.home.title}
        description={siteConfig.pageMeta.home.description}
      />
      <HeroSection />
      <StoryStripSection />
      <SignatureDrinksSection />
      <WhyMesaSection />
      <AmbienceGallerySection />
      <TestimonialsSection />
      <FinalCTASection />
    </>
  );
}

