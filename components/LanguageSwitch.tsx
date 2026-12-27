import { setLanguage } from "@/lib/actions";
import { getDictionary, type Language } from "@/lib/i18n";
import styles from "./LanguageSwitch.module.css";

export function LanguageSwitch({ language }: { language: Language }) {
  const other: Language = language === "en" ? "ar" : "en";

  return (
    <form action={setLanguage}>
      <input type="hidden" name="language" value={other} />
      <button type="submit" lang={other} className={styles.button}>
        {getDictionary(language).switchTo}
      </button>
    </form>
  );
}
