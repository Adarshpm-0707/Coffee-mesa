import { cn } from '../../utils/cn';

export function ImageWithZoom({
  src,
  alt,
  aspectClassName = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  priority = false,
}) {
  return (
    <div className={cn('group overflow-hidden bg-sand/50', aspectClassName, className)}>
      <img
        src={src}
        alt={alt}
        loading={priority ? undefined : 'lazy'}
        decoding="async"
        className={cn(
          'w-full h-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 motion-reduce:transform-none',
          imgClassName
        )}
      />
    </div>
  );
}

