import { menuNote } from '../../../data/menu';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { Eyebrow } from '../../../components/ui/Eyebrow';
import { Button } from '../../../components/ui/Button';
import { Reveal } from '../../../components/motion/Reveal';

export function MenuNoteSection() {
  return (
    <Section tone="sand" spacing="compact" bordered>
      <Container>
        <Reveal>
          <div className="border border-espresso/12 bg-cream p-7 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              {menuNote.eyebrow && <Eyebrow>{menuNote.eyebrow}</Eyebrow>}
              <h2 className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] text-espresso leading-tight">
                {menuNote.title}
              </h2>

              {menuNote.highlights && (
                <ul className="flex flex-wrap gap-2 pt-2">
                  {menuNote.highlights.map((item) => (
                    <li
                      key={item}
                      className="px-3 py-1 border border-espresso/12 bg-sand/30 font-sans text-[11px] uppercase tracking-[0.16em] text-espresso"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-espresso/12 lg:pl-12">
              <p className="text-sm sm:text-base text-mist leading-relaxed font-light">
                {menuNote.description}
              </p>

              {menuNote.cta && (
                <div>
                  <Button to={menuNote.cta.to} variant="outline" size="md">
                    {menuNote.cta.label}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
