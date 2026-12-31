import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { Notice } from "@/components/Notice";
import { PageTitle } from "@/components/PageTitle";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getProjects } from "@/lib/project-store";
import { isProjectStatus } from "@/lib/projects";
import { getProfile } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.nav.projects} | ${text.siteName}` };
}

/** The full list. The database returns only the projects this person may see. */
export default async function ProjectsPage({ searchParams }: PageProps<"/projects">) {
  const [language, profile, projects, { status }] = await Promise.all([
    getLanguage(),
    getProfile(),
    getProjects(),
    searchParams,
  ]);
  const text = getDictionary(language);
  if (!profile || !projects) return <Notice kind="error">{text.loadFailed}</Notice>;
  const startStatus = isProjectStatus(status) ? status : "all";
  const { heading, intro } = text.dashboards[profile.role];

  return (
    <>
      <PageTitle title={heading} intro={intro}>
        {profile.role === "engineer" && (
          <ButtonLink href="/submit">{text.submit.link}</ButtonLink>
        )}
      </PageTitle>
      <ProjectBrowser
        key={startStatus}
        language={language}
        role={profile.role}
        projects={projects}
        startStatus={startStatus}
      />
    </>
  );
}
