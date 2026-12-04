import { Link } from 'react-router-dom';
import {
  Armchair,
  ArrowRight,
  GraduationCap,
  Package,
  ShoppingBag,
  Sparkles,
  Users,
} from 'lucide-react';
import { Card } from '../ui/Card';

const serviceIcons = {
  Armchair,
  ShoppingBag,
  Sparkles,
  Users,
  Package,
  GraduationCap,
};

export function ServiceCard({ service }) {
  const Icon = serviceIcons[service.icon] || Sparkles;

  return (
    <Card hoverable className="p-7 sm:p-8 flex flex-col justify-between h-full group">
      <div>
        <div className="w-11 h-11 border border-espresso/15 flex items-center justify-center text-caramel mb-6 group-hover:border-caramel transition-colors">
          <Icon className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <h3 className="font-display text-2xl font-normal tracking-[-0.015em] text-espresso leading-tight mb-3">
          {service.title}
        </h3>
        <p className="text-sm text-mist leading-relaxed">
          {service.description}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-espresso/10">
        <Link
          to={service.linkTo}
          className="inline-flex items-center gap-2 min-h-[44px] font-sans text-xs font-medium uppercase tracking-[0.2em] text-espresso group/link"
        >
          <span className="relative after:absolute after:left-0 after:-bottom-0.5 after:h-[1px] after:w-0 after:bg-espresso group-hover/link:after:w-full after:transition-all after:duration-300">
            {service.linkLabel}
          </span>
          <ArrowRight
            className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </Card>
  );
}

