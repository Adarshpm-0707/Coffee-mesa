import { useId } from 'react';
import { cn } from '../../utils/cn';

export function Input({
  label,
  id: providedId,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  autoComplete,
  className = '',
  inputClassName = '',
  ...props
}) {
  const generatedId = useId();
  const inputId = providedId || `${name || 'input'}-${generatedId}`;
  const errorId = `${inputId}-error`;

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block font-sans text-xs font-medium uppercase tracking-[0.2em] text-espresso mb-2"
        >
          {label}
          {required && <span className="text-caramel ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full min-h-[46px] px-4 py-3 bg-transparent border rounded-none font-sans text-sm text-espresso placeholder:text-mist/80 transition-colors duration-200 focus:outline-none',
          error
            ? 'border-red-700 focus:border-red-800'
            : 'border-espresso/20 focus:border-espresso',
          inputClassName
        )}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-700 font-sans">
          {error}
        </p>
      )}
    </div>
  );
}

