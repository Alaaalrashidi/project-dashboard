import { Notice } from "@/components/Notice";
import { PageHeading } from "@/components/PageHeading";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getProjects } from "@/lib/project-store";
import { requireUser } from "@/lib/session";

export default async function HomePage({ searchParams }: PageProps<"/">) {
  await requireUser();
  const [language, projects, { submitted }] = await Promise.all([
    getLanguage(),
    getProjects(),
    searchParams,
  ]);
  if (!projects) {
    return (
      <>
        <PageHeading language={language} />
        <Notice kind="error">{getDictionary(language).loadFailed}</Notice>
      </>
    );
  }
  const newProject = submitted && projects.find((project) => project.id === submitted);

  return (
    <>
      <PageHeading language={language} projects={projects} />
      {newProject && (
        <Notice kind="success">
          {getDictionary(language).submit.success} <strong>{newProject.title[language]}</strong>
        </Notice>
      )}
      <ProjectBrowser language={language} projects={projects} />
    </>
  );
}
