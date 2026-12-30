"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/account-actions";
import { Avatar } from "./Avatar";
import styles from "./SiteHeader.module.css";

/** Every page except these two needs a sign-in, so they are the only ones without the menu. */
const signedOutPages = ["/sign-in", "/sign-up"];

type Props = {
  /** Null when their details cannot be read. */
  person: { name: string; photo: string | null } | null;
  profileLabel: string;
  signOutLabel: string;
};

export function AccountMenu({ person, profileLabel, signOutLabel }: Props) {
  if (signedOutPages.includes(usePathname())) return null;
  return (
    <>
      <Link href="/profile" title={profileLabel} className={styles.link}>
        {person ? (
          <>
            <Avatar name={person.name} photo={person.photo} />
            <span className="visuallyHidden">{profileLabel}: </span>
            <bdi className={styles.person}>{person.name}</bdi>
          </>
        ) : (
          profileLabel
        )}
      </Link>
      <form action={signOut}>
        <button type="submit" className={styles.link}>
          {signOutLabel}
        </button>
      </form>
    </>
  );
}
