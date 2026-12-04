import { servicesList } from '../../../data/services';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { Stagger, StaggerItem } from '../../../components/motion/Stagger';
import { ServiceCard } from '../../../components/common/ServiceCard';

export function ServicesGridSection() {
  return (
    <Section tone="cream">
      <Container>
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesList.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

