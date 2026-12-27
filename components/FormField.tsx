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
  type?: "text" | "date";
  inputMode?: "decimal";
  /** Language of the typed text, when it differs from the page. */
  textLanguage?: "en" | "ar";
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
  type = "text",
  inputMode,
  textLanguage,
}: Props) {
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const shared = {
    id: name,
    name,
    defaultValue,
    required: true,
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
      ) : (
        <input
          {...shared}
          type={type}
          inputMode={inputMode}
          autoComplete="off"
          lang={textLanguage}
          dir={textLanguage && (textLanguage === "ar" ? "rtl" : "ltr")}
        />
      )}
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
