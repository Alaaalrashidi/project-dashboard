import type { Metadata } from "next";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { SubmitProjectForm } from "@/components/SubmitProjectForm";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getDepartments } from "@/lib/project-store";
import { requireUser } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.submit.heading} | ${text.siteName}`, description: text.submit.intro };
}

export default async function SubmitPage() {
  await requireUser();
  const [language, departments] = await Promise.all([getLanguage(), getDepartments()]);
  const text = getDictionary(language).submit;

  return (
    <FormPage title={text.heading} intro={text.intro} back={text.back}>
      {departments ? (
        <SubmitProjectForm language={language} departments={departments} />
      ) : (
        <Notice kind="error">{text.unavailable}</Notice>
      )}
    </FormPage>
  );
}
