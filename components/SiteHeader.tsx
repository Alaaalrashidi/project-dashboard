import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import { AccountMenu } from "./AccountMenu";
import { LanguageSwitch } from "./LanguageSwitch";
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
          <AccountMenu profileLabel={text.account.profile} signOutLabel={text.account.signOut} />
          <LanguageSwitch language={language} />
        </div>
      </div>
    </header>
  );
}
