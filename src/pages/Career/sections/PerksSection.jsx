import { BookOpen, Clock, TrendingUp, Utensils } from 'lucide-react';
import { careerPerks } from '../../../data/jobs';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Card } from '../../../components/ui/Card';
import { Reveal } from '../../../components/motion/Reveal';
import { Stagger, StaggerItem } from '../../../components/motion/Stagger';

const perkIcons = {
  BookOpen,
  Clock,
  Utensils,
  TrendingUp,
};

export function PerksSection() {
  return (
    <Section tone="cream">
      <Container>
        <Reveal className="mb-12 md:mb-16">
          <SectionHeading
            eyebrow={careerPerks.eyebrow}
            title={careerPerks.title}
            subtitle={careerPerks.subtitle}
          />
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {careerPerks.items.map((perk) => {
            const Icon = perkIcons[perk.icon] || BookOpen;
            return (
              <StaggerItem key={perk.id}>
                <Card hoverable className="p-7 h-full">
                  <div className="w-11 h-11 border border-espresso/15 flex items-center justify-center text-caramel mb-6">
                    <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-espresso leading-snug mb-3">
                    {perk.title}
                  </h3>
                  <p className="text-sm text-mist leading-relaxed">
                    {perk.description}
                  </p>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </Section>
  );
}

