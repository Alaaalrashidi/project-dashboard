import { Notice } from "@/components/Notice";
import { PageHeading } from "@/components/PageHeading";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { getDictionary, isProjectNotice } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getProjects } from "@/lib/project-store";
import { getProfile } from "@/lib/session";

/** The dashboard. The database returns only the projects this person may see. */
export default async function HomePage({ searchParams }: PageProps<"/">) {
  const [language, profile, projects, { done, project: id }] = await Promise.all([
    getLanguage(),
    getProfile(),
    getProjects(),
    searchParams,
  ]);
  const text = getDictionary(language);
  if (!profile || !projects) {
    return (
      <>
        <PageHeading language={language} role={profile?.role ?? "engineer"} />
        <Notice kind="error">{text.loadFailed}</Notice>
      </>
    );
  }
  const changed = isProjectNotice(done) && projects.find((project) => project.id === id);

  return (
    <>
      <PageHeading language={language} role={profile.role} projects={projects} />
      {changed && (
        <Notice kind="success">
          {text.projectNotices[done]} <strong>{changed.title[language]}</strong>
        </Notice>
      )}
      <ProjectBrowser language={language} role={profile.role} projects={projects} />
    </>
  );
}
