import { siteConfig } from '../../data/siteConfig';
import { aboutHeader } from '../../data/team';
import { PageHeader, PageMeta } from '../../components/common/PageHeader';
import { OurStorySection } from './sections/OurStorySection';
import { TimelineSection } from './sections/TimelineSection';
import { ValuesSection } from './sections/ValuesSection';

export default function About() {
  return (
    <>
      <PageMeta
        title={siteConfig.pageMeta.about.title}
        description={siteConfig.pageMeta.about.description}
      />
      <PageHeader {...aboutHeader} />
      <OurStorySection />
      <TimelineSection />
      <ValuesSection />
    </>
  );
}
