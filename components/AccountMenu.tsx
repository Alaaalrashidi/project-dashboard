"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/account-actions";
import styles from "./SiteHeader.module.css";

/** Every page except these two needs a sign-in, so they are the only ones without the menu. */
const signedOutPages = ["/sign-in", "/sign-up"];

type Props = { profileLabel: string; signOutLabel: string };

export function AccountMenu({ profileLabel, signOutLabel }: Props) {
  if (signedOutPages.includes(usePathname())) return null;
  return (
    <>
      <Link href="/profile" className={styles.link}>
        {profileLabel}
      </Link>
      <form action={signOut}>
        <button type="submit" className={styles.link}>
          {signOutLabel}
        </button>
      </form>
    </>
  );
}
