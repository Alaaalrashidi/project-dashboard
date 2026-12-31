import type { Metadata } from "next";
import { CancelProjectForm } from "@/components/CancelProjectForm";
import { FormPage } from "@/components/FormPage";
import { ProjectDetails } from "@/components/ProjectDetails";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { requireOpenProject } from "@/lib/project-store";
import { requireRole } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.cancelPage.heading} | ${text.siteName}` };
}

export default async function CancelProjectPage({ params }: PageProps<"/projects/[id]/cancel">) {
  await requireRole("engineer");
  const project = await requireOpenProject((await params).id);
  const language = await getLanguage();
  const text = getDictionary(language);

  return (
    <FormPage
      title={text.cancelPage.heading}
      intro={text.cancelPage.intro}
      back={{ href: `/projects/${project.id}`, label: text.backToProject }}
    >
      <h2>{project.title[language]}</h2>
      <ProjectDetails language={language} project={project} showSubmitter={false} />
      <CancelProjectForm language={language} id={project.id} />
    </FormPage>
  );
}
