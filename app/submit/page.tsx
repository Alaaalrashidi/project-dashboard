import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/Notice";
import { SubmitProjectForm } from "@/components/SubmitProjectForm";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getDepartments } from "@/lib/project-store";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.submit.heading} | ${text.siteName}`, description: text.submit.intro };
}

export default async function SubmitPage() {
  const [language, departments] = await Promise.all([getLanguage(), getDepartments()]);
  const text = getDictionary(language).submit;

  return (
    <div className={styles.page}>
      <Link href="/" className={styles.back}>
        {text.back}
      </Link>
      <h1 className={styles.title}>{text.heading}</h1>
      <p className={styles.intro}>{text.intro}</p>
      {departments ? (
        <SubmitProjectForm language={language} departments={departments} />
      ) : (
        <Notice kind="error">{text.unavailable}</Notice>
      )}
    </div>
  );
}
