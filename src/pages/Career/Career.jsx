import { useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import { careerHeader } from '../../data/jobs';
import { PageHeader, PageMeta } from '../../components/common/PageHeader';
import { PerksSection } from './sections/PerksSection';
import { OpenPositionsSection } from './sections/OpenPositionsSection';
import { ApplicationFormSection } from './sections/ApplicationFormSection';

export default function Career() {
  const [selectedRole, setSelectedRole] = useState('');

  const handleSelectRole = (roleTitle) => {
    setSelectedRole(roleTitle);
    const formSection = document.getElementById('career-application-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <PageMeta
        title={siteConfig.pageMeta.career.title}
        description={siteConfig.pageMeta.career.description}
      />
      <PageHeader {...careerHeader} />
      <PerksSection />
      <OpenPositionsSection onSelectRole={handleSelectRole} />
      <ApplicationFormSection selectedRole={selectedRole} />
    </>
  );
}

