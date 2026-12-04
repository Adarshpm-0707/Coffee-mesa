import { stats } from '../../../data/team';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { StatItem } from '../../../components/common/StatItem';

export function StatsSection() {
  return (
    <Section tone="espresso" spacing="compact" className="border-y border-cream/10">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 sm:gap-y-0">
          {stats.map((stat, idx) => (
            <StatItem
              key={stat.id}
              stat={stat}
              light
              indexLabel={String(idx + 1).padStart(2, '0')}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
