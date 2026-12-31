import type { Metadata } from "next";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { ProjectForm } from "@/components/ProjectForm";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { submitProject } from "@/lib/project-actions";
import { getDepartments } from "@/lib/project-store";
import { requireRole } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.submit.heading} | ${text.siteName}`, description: text.submit.intro };
}

export default async function SubmitPage() {
  await requireRole("engineer");
  const [language, departments] = await Promise.all([getLanguage(), getDepartments()]);
  const text = getDictionary(language).submit;

  return (
    <FormPage title={text.heading} intro={text.intro} back={{ href: "/projects", label: text.back }}>
      {departments ? (
        <ProjectForm
          language={language}
          departments={departments}
          action={submitProject}
          submitLabel={text.send}
        />
      ) : (
        <Notice kind="error">{text.unavailable}</Notice>
      )}
    </FormPage>
  );
}
