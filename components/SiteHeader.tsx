import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import { findUser, getProfile } from "@/lib/session";
import { AccountMenu } from "./AccountMenu";
import { LanguageSwitch } from "./LanguageSwitch";
import styles from "./SiteHeader.module.css";

export async function SiteHeader({ language }: { language: Language }) {
  const text = getDictionary(language);
  const profile = (await findUser()) ? await getProfile() : null;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.name}>
          {text.siteName}
        </Link>
        <div className={styles.links}>
          <AccountMenu
            person={profile && { name: profile.name, photo: profile.photo }}
            profileLabel={text.account.profile}
            signOutLabel={text.account.signOut}
          />
          <LanguageSwitch language={language} />
        </div>
      </div>
    </header>
  );
}
