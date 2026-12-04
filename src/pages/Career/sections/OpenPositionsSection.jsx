import { jobOpenings, openPositionsHeader } from '../../../data/jobs';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { JobCard } from '../../../components/common/JobCard';

export function OpenPositionsSection({ onSelectRole }) {
  return (
    <Section tone="sand" bordered>
      <Container>
        <Reveal className="mb-12 md:mb-14">
          <SectionHeading
            eyebrow={openPositionsHeader.eyebrow}
            title={openPositionsHeader.title}
            subtitle={openPositionsHeader.subtitle}
          />
        </Reveal>

        <div className="space-y-4">
          {jobOpenings.map((job, idx) => (
            <Reveal key={job.id} delay={0.05 * idx}>
              <JobCard job={job} onApply={onSelectRole} defaultOpen={idx === 0} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

