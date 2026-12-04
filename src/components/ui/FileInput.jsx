import { useId, useRef } from 'react';
import { FileText, Upload, X } from 'lucide-react';
import { cn } from '../../utils/cn';

function formatFileSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileInput({
  label,
  id: providedId,
  name,
  file,
  onFileChange,
  accept = '.pdf,.doc,.docx',
  helperText = 'PDF or DOCX up to 5 MB',
  error,
  required = false,
  className = '',
}) {
  const generatedId = useId();
  const inputId = providedId || `${name || 'file'}-${generatedId}`;
  const errorId = `${inputId}-error`;
  const inputRef = useRef(null);

  const handleChange = (event) => {
    const selected = event.target.files?.[0] || null;
    onFileChange(selected);
  };

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    onFileChange(null);
  };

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

      <div
        className={cn(
          'border bg-transparent px-4 py-3.5 rounded-none transition-colors duration-200',
          error ? 'border-red-700' : 'border-espresso/20 focus-within:border-espresso'
        )}
      >
        <input
          ref={inputRef}
          id={inputId}
          name={name}
          type="file"
          accept={accept}
          onChange={handleChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="sr-only"
        />

        {file ? (
          <div className="flex items-center justify-between gap-3 min-h-[36px]">
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="w-4 h-4 text-caramel shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-sans text-espresso truncate">{file.name}</p>
                <p className="text-xs font-sans text-mist">{formatFileSize(file.size)}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClear}
              aria-label={`Remove selected file ${file.name}`}
              className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-mist hover:text-espresso transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <label
            htmlFor={inputId}
            className="flex flex-wrap items-center justify-between gap-3 cursor-pointer min-h-[36px]"
          >
            <span className="inline-flex items-center gap-2.5 text-sm font-sans text-espresso">
              <Upload className="w-4 h-4 text-caramel shrink-0" aria-hidden="true" />
              <span>Choose resume file</span>
            </span>
            <span className="text-xs font-sans text-mist">{helperText}</span>
          </label>
        )}
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-700 font-sans">
          {error}
        </p>
      )}
    </div>
  );
}

