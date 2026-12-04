import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { ImageWithZoom } from './ImageWithZoom';
import { cn } from '../../utils/cn';

export function MenuItemCard({ item, variant = 'list', className = '' }) {
  const formattedPrice = `₹${item.price}`;

  if (variant === 'featured') {
    return (
      <Card hoverable className={cn('group flex flex-col h-full bg-cream', className)}>
        {item.image && (
          <ImageWithZoom
            src={item.image.src}
            alt={item.image.alt}
            aspectClassName="aspect-[4/3]"
          />
        )}
        <div className="p-6 flex flex-col flex-1 justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-normal tracking-[-0.015em] text-espresso leading-snug">
                {item.name}
              </h3>
              <span className="font-sans text-sm font-medium text-espresso tabular-nums shrink-0 pt-1">
                {formattedPrice}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-mist leading-relaxed">
              {item.description}
            </p>
          </div>

          {item.tags && item.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-espresso/10">
              {item.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          )}
        </div>
      </Card>
    );
  }

  return (
    <article
      className={cn(
        'py-6 border-b border-espresso/12 flex flex-col justify-between gap-3 group',
        className
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="font-display text-xl sm:text-[22px] font-normal tracking-[-0.015em] text-espresso leading-snug group-hover:text-roast transition-colors">
            {item.name}
          </h3>
          {item.tags &&
            item.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
        </div>
        <span className="font-sans text-sm sm:text-base font-medium text-espresso tabular-nums shrink-0">
          {formattedPrice}
        </span>
      </div>

      <p className="text-sm text-mist leading-relaxed max-w-2xl">
        {item.description}
      </p>
    </article>
  );
}

