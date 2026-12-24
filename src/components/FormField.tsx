import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';

interface FormFieldOwnProps {
  /** Підпис поля. Завжди стоїть над полем. */
  label: string;
  /** Текст помилки. Якщо він є, поле в стані помилки: межа й текст `danger`, іконка. */
  error?: string;
  /** Префікс перед текстом помилки: його чує диктор, на екрані його не видно. В англійській версії — `Error:`. */
  errorPrefix?: string;
  /** Підказка під полем. Поки є помилка, замість неї показується текст помилки. */
  hint?: string;
  /** Лічильник під полем праворуч, наприклад `12 / 1000`. Понад ліміт — стан помилки задає `counterOver`. */
  counter?: string;
  /** `true` — лічильник кольору `danger`: ліміт перевищено. */
  counterOver?: boolean;
}

type InputFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  /** `true` — багаторядкове поле (`textarea`), наприклад для повідомлення. */
  multiline?: false;
};

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  multiline: true;
};

export type FormFieldProps = FormFieldOwnProps & (InputFieldProps | TextareaFieldProps);

const base =
  'w-full border-2 px-4 py-2 font-ui text-body text-text md:text-button ' +
  'transition duration-200 ease-out motion-reduce:transition-none ' +
  'placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-text';

// Повне заокруглення обрізало б текст у кутах високого поля, тому там радіус картки.
const singleLine = 'rounded-control';
const multiLine = 'rounded-card resize-y';

const normal = 'border-text-muted bg-surface hover:border-text focus-visible:border-accent active:bg-canvas';
const invalid = 'border-danger bg-surface hover:bg-canvas active:bg-canvas';
const disabledStyles =
  'border-line bg-canvas text-text-muted cursor-not-allowed placeholder:text-text-muted';

// Обгортки не пускають проп `multiline` у DOM.
function InputControl(props: InputFieldProps) {
  const attributes = { ...props };
  delete attributes.multiline;
  return <input {...attributes} />;
}

function TextareaControl({ rows = 5, ...props }: TextareaFieldProps) {
  const attributes: TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline?: boolean } = {
    ...props,
  };
  delete attributes.multiline;
  return <textarea {...attributes} rows={rows} />;
}

/**
 * Текстове поле з підписом. Підпис завжди над полем, помилка під полем.
 */
export function FormField({
  label,
  error,
  errorPrefix = 'Помилка:',
  hint,
  counter,
  counterOver = false,
  disabled = false,
  id,
  className = '',
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const errorId = `${fieldId}-error`;
  const hasError = Boolean(error) && !disabled;
  const hintId = `${fieldId}-hint`;
  const hasHint = Boolean(hint) && !hasError;

  const stateClasses = disabled ? disabledStyles : hasError ? invalid : normal;

  const controlProps = {
    id: fieldId,
    disabled,
    'aria-invalid': hasError || undefined,
    'aria-describedby': hasError ? errorId : hasHint ? hintId : rest['aria-describedby'],
  };
  const classes = (shape: string) =>
    [base, shape, stateClasses, className].filter(Boolean).join(' ');

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={fieldId}
        className={`font-ui text-body ${disabled ? 'text-text-muted' : 'text-text'}`}
      >
        {label}
      </label>
      {rest.multiline ? (
        <TextareaControl {...rest} {...controlProps} className={classes(multiLine)} />
      ) : (
        <InputControl {...rest} {...controlProps} className={classes(singleLine)} />
      )}
      {(hasHint || hasError || counter) && (
        <div className="flex items-start justify-between gap-4">
          {hasHint && (
            <p id={hintId} className="font-ui text-caption text-text-muted">
              {hint}
            </p>
          )}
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
              <span>
                <span className="sr-only">{errorPrefix} </span>
                {error}
              </span>
            </p>
          )}
          {counter && (
            <p
              className={`ml-auto shrink-0 font-ui text-caption ${counterOver ? 'text-danger' : 'text-text-muted'}`}
            >
              {counter}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
