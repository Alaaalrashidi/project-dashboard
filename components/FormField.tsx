import styles from "./FormField.module.css";

type Option = { value: string; label: string };

type Props = {
  name: string;
  label: string;
  hint?: string;
  error?: string;
  defaultValue: string;
  /** Give options to show a list to choose from. */
  options?: Option[];
  placeholder?: string;
  /** Give a number of lines for a longer text box. */
  rows?: number;
  type?: "text" | "date" | "email" | "password" | "tel";
  autoComplete?: string;
  autoFocus?: boolean;
  inputMode?: "decimal";
  /** Language of the typed text, when it differs from the page. */
  textLanguage?: "en" | "ar";
  onValueChange?: (value: string) => void;
  /** Extra information shown right under the control. */
  children?: React.ReactNode;
};

/** One labelled form control with its hint and error message. */
export function FormField({
  name,
  label,
  hint,
  error,
  defaultValue,
  options,
  placeholder,
  rows,
  type = "text",
  autoComplete = "off",
  autoFocus,
  inputMode,
  textLanguage,
  onValueChange,
  children,
}: Props) {
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  // Emails, passwords and phone numbers read left to right in Arabic too.
  const leftToRight = textLanguage === "en" || ["email", "password", "tel"].includes(type);
  const direction = textLanguage === "ar" ? "rtl" : leftToRight ? "ltr" : undefined;
  const shared = {
    id: name,
    name,
    defaultValue,
    "aria-required": rows === undefined,
    "aria-invalid": Boolean(error),
    "aria-describedby": [hint && hintId, error && errorId].filter(Boolean).join(" ") || undefined,
    className: styles.control,
  };

  return (
    <div className={styles.field}>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>
      {options ? (
        <select {...shared}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea {...shared} rows={rows} className={`${styles.control} ${styles.long}`} />
      ) : (
        <input
          {...shared}
          type={type}
          onChange={onValueChange && ((event) => onValueChange(event.target.value))}
          inputMode={inputMode}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          lang={textLanguage}
          dir={direction}
        />
      )}
      {children}
      {hint && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
