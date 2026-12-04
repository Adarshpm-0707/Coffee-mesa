import { cn } from '../../utils/cn';

export function Container({ children, className = '', as: Component = 'div' }) {
  return (
    <Component className={cn('w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12', className)}>
      {children}
    </Component>
  );
}

