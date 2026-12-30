import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import { LanguageSwitch } from "./LanguageSwitch";
import { ProfileLink } from "./ProfileLink";
import styles from "./SiteHeader.module.css";

export function SiteHeader({ language }: { language: Language }) {
  const text = getDictionary(language);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.name}>
          {text.siteName}
        </Link>
        <div className={styles.links}>
          <ProfileLink label={text.account.profile} />
          <LanguageSwitch language={language} />
        </div>
      </div>
    </header>
  );
}
