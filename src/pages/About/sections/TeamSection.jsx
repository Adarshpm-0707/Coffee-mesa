import { teamSection } from '../../../data/team';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Reveal } from '../../../components/motion/Reveal';
import { Stagger, StaggerItem } from '../../../components/motion/Stagger';
import { TeamCard } from '../../../components/common/TeamCard';

export function TeamSection() {
  return (
    <Section tone="sand" bordered>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 md:pb-14 mb-10 md:mb-14 border-b border-espresso/12">
          <Reveal>
            <SectionHeading
              eyebrow={teamSection.eyebrow}
              title={teamSection.title}
            />
          </Reveal>
          {teamSection.subtitle && (
            <Reveal delay={0.1} className="max-w-md">
              <p className="text-sm sm:text-base text-mist font-light leading-relaxed">
                {teamSection.subtitle}
              </p>
            </Reveal>
          )}
        </div>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamSection.members.map((member) => (
            <StaggerItem key={member.id}>
              <TeamCard member={member} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
