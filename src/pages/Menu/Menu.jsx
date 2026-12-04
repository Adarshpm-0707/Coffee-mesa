import { siteConfig } from '../../data/siteConfig';
import { menuHeader } from '../../data/menu';
import { PageHeader, PageMeta } from '../../components/common/PageHeader';
import { MenuCatalogSection } from './sections/MenuCatalogSection';

export default function Menu() {
  return (
    <>
      <PageMeta
        title={siteConfig.pageMeta.menu.title}
        description={siteConfig.pageMeta.menu.description}
      />
      <PageHeader {...menuHeader} />
      <MenuCatalogSection />
    </>
  );
}

