import { siteConfig } from '../../data/siteConfig';
import { PageMeta } from '../../components/common/PageHeader';
import { ContactMainSection } from './sections/ContactMainSection';

export default function Contact() {
  return (
    <>
      <PageMeta
        title={siteConfig.pageMeta.contact.title}
        description={siteConfig.pageMeta.contact.description}
      />
      <ContactMainSection />
    </>
  );
}
