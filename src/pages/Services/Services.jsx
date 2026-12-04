import { siteConfig } from '../../data/siteConfig';
import { servicesHeader } from '../../data/services';
import { PageHeader, PageMeta } from '../../components/common/PageHeader';
import { ServicesGridSection } from './sections/ServicesGridSection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { RetailHighlightSection } from './sections/RetailHighlightSection';
import { FaqSection } from './sections/FaqSection';

export default function Services() {
  return (
    <>
      <PageMeta
        title={siteConfig.pageMeta.services.title}
        description={siteConfig.pageMeta.services.description}
      />
      <PageHeader {...servicesHeader} />
      <ServicesGridSection />
      <HowItWorksSection />
      <RetailHighlightSection />
      <FaqSection />
    </>
  );
}

