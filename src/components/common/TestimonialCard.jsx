import { Card } from '../ui/Card';

export function TestimonialCard({ testimonial }) {
  return (
    <Card className="p-7 sm:p-8 flex flex-col justify-between h-full bg-cream">
      <div>
        <span
          aria-hidden="true"
          className="block font-display text-4xl font-light leading-none text-caramel mb-4"
        >
          “
        </span>
        <blockquote className="font-display text-lg sm:text-xl text-espresso leading-relaxed font-light tracking-[-0.01em]">
          {testimonial.quote}
        </blockquote>
      </div>

      <footer className="mt-7 pt-5 border-t border-espresso/10">
        <p className="font-sans text-sm font-medium text-espresso">{testimonial.name}</p>
        <p className="font-sans text-xs uppercase tracking-[0.18em] text-mist mt-1">
          {testimonial.detail}
        </p>
      </footer>
    </Card>
  );
}

