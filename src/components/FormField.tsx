import { useId, type InputHTMLAttributes } from 'react';

export interface FormFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Підпис поля. Завжди стоїть над полем. */
  label: string;
  /** Текст помилки. Якщо він є, поле в стані помилки: межа й текст `danger`, іконка. */
  error?: string;
}

const base =
  'w-full rounded-control border-2 px-4 py-3 font-ui text-button text-text ' +
  'placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-text';

const normal = 'border-text-muted bg-surface hover:border-text';
const invalid = 'border-danger bg-surface hover:border-danger';
const disabledStyles =
  'border-line bg-canvas text-text-muted cursor-not-allowed placeholder:text-text-muted';

/**
 * Текстове поле з підписом. Підпис завжди над полем, помилка під полем.
 */
export function FormField({
  label,
  error,
  disabled = false,
  id,
  className = '',
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hasError = Boolean(error) && !disabled;

  const stateClasses = disabled ? disabledStyles : hasError ? invalid : normal;

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={inputId}
        className={`font-ui text-body ${disabled ? 'text-text-muted' : 'text-text'}`}
      >
        {label}
      </label>
      <input
        {...rest}
        id={inputId}
        disabled={disabled}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? errorId : rest['aria-describedby']}
        className={[base, stateClasses, className].filter(Boolean).join(' ')}
      />
      {hasError && (
        <p
          id={errorId}
          role="alert"
          className="flex items-start gap-2 font-ui text-caption text-danger"
        >
          <span aria-hidden="true" className="flex h-6 shrink-0 items-center">
            <svg
              viewBox="0 0 16 16"
              className="size-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            >
              <circle cx="8" cy="8" r="7" />
              <path d="M8 4.5v4" />
              <circle cx="8" cy="11.25" r="0.6" fill="currentColor" />
            </svg>
          </span>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
