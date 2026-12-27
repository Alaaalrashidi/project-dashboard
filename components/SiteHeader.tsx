import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ language }: { language: Language }) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.name}>
          {getDictionary(language).siteName}
        </Link>
        <LanguageSwitch language={language} />
      </div>
    </header>
  );
}
