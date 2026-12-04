import { siteConfig } from '../../../data/siteConfig';
import { CTASection } from '../../../components/common/CTASection';

export function FinalCTASection() {
  const { finalCta } = siteConfig.homeContent;
  return <CTASection {...finalCta} />;
}

