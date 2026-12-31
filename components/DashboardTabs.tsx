import Link from "next/link";
import { getDictionary, type Language } from "@/lib/i18n";
import styles from "./DashboardTabs.module.css";

const tabs = [
  { page: "home", href: "/" },
  { page: "projects", href: "/projects" },
] as const;

export type DashboardPage = (typeof tabs)[number]["page"];

/** Switches between the two main pages. */
export function DashboardTabs({ language, current }: { language: Language; current: DashboardPage }) {
  const text = getDictionary(language).nav;

  return (
    <nav aria-label={text.label} className={styles.tabs}>
      {tabs.map(({ page, href }) => (
        <Link
          key={page}
          href={href}
          aria-current={page === current ? "page" : undefined}
          className={styles.tab}
        >
          {text[page]}
        </Link>
      ))}
    </nav>
  );
}
