import type { Metadata } from "next";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { ProjectForm } from "@/components/ProjectForm";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { updateProject } from "@/lib/project-actions";
import { toFormValues } from "@/lib/project-form";
import { getDepartments, requireOpenProject } from "@/lib/project-store";
import { requireRole } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.editPage.heading} | ${text.siteName}` };
}

export default async function EditProjectPage({ params }: PageProps<"/projects/[id]/edit">) {
  await requireRole("engineer");
  const project = await requireOpenProject((await params).id);
  const [language, departments] = await Promise.all([getLanguage(), getDepartments()]);
  const text = getDictionary(language);

  return (
    <FormPage
      title={text.editPage.heading}
      intro={text.editPage.intro}
      back={{ href: `/projects/${project.id}`, label: text.backToProject }}
    >
      {departments ? (
        <ProjectForm
          language={language}
          departments={departments}
          action={updateProject.bind(null, project.id)}
          values={toFormValues(project)}
          submitLabel={text.editPage.save}
        />
      ) : (
        <Notice kind="error">{text.submit.unavailable}</Notice>
      )}
    </FormPage>
  );
}
