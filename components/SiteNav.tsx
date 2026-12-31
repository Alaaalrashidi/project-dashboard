"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isSignedOutPage } from "./signedOutPages";
import styles from "./SiteHeader.module.css";

type Props = { label: string; homeLabel: string; projectsLabel: string };

export function SiteNav({ label, homeLabel, projectsLabel }: Props) {
  const path = usePathname();
  if (isSignedOutPage(path)) return null;
  const inProjects = path.startsWith("/projects") || path === "/submit";

  return (
    <nav aria-label={label} className={styles.nav}>
      <Link href="/" aria-current={path === "/" ? "page" : undefined} className={styles.link}>
        {homeLabel}
      </Link>
      <Link href="/projects" aria-current={inProjects ? "true" : undefined} className={styles.link}>
        {projectsLabel}
      </Link>
    </nav>
  );
}
