import { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export function Select({
  label,
  id: providedId,
  name,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  error,
  required = false,
  className = '',
  ...props
}) {
  const generatedId = useId();
  const selectId = providedId || `${name || 'select'}-${generatedId}`;
  const errorId = `${selectId}-error`;

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={selectId}
          className="block font-sans text-xs font-medium uppercase tracking-[0.2em] text-espresso mb-2"
        >
          {label}
          {required && <span className="text-caramel ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'w-full min-h-[46px] appearance-none pl-4 pr-10 py-3 bg-cream border rounded-none font-sans text-sm text-espresso transition-colors duration-200 focus:outline-none cursor-pointer',
            !value && 'text-mist',
            error
              ? 'border-red-700 focus:border-red-800'
              : 'border-espresso/20 focus:border-espresso'
          )}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => {
            const optionValue = typeof option === 'string' ? option : option.value;
            const optionLabel = typeof option === 'string' ? option : option.label;
            return (
              <option key={optionValue} value={optionValue} className="text-espresso bg-cream">
                {optionLabel}
              </option>
            );
          })}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-mist"
          aria-hidden="true"
        />
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-700 font-sans">
          {error}
        </p>
      )}
    </div>
  );
}

