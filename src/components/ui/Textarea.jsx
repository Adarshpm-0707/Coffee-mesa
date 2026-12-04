import { useId } from 'react';
import { cn } from '../../utils/cn';

export function Textarea({
  label,
  id: providedId,
  name,
  value,
  onChange,
  placeholder,
  rows = 4,
  error,
  required = false,
  className = '',
  textareaClassName = '',
  ...props
}) {
  const generatedId = useId();
  const textareaId = providedId || `${name || 'textarea'}-${generatedId}`;
  const errorId = `${textareaId}-error`;

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block font-sans text-xs font-medium uppercase tracking-[0.2em] text-espresso mb-2"
        >
          {label}
          {required && <span className="text-caramel ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full px-4 py-3 bg-transparent border rounded-none font-sans text-sm text-espresso placeholder:text-mist/80 transition-colors duration-200 focus:outline-none resize-y min-h-[120px]',
          error
            ? 'border-red-700 focus:border-red-800'
            : 'border-espresso/20 focus:border-espresso',
          textareaClassName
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

