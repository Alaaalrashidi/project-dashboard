"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SiteHeader.module.css";

/** Every page except these two needs a sign-in, so they are the only ones without the link. */
const signedOutPages = ["/sign-in", "/sign-up"];

export function ProfileLink({ label }: { label: string }) {
  if (signedOutPages.includes(usePathname())) return null;
  return (
    <Link href="/profile" className={styles.link}>
      {label}
    </Link>
  );
}
