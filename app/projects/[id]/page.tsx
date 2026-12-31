import type { Metadata } from "next";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { PhaseHistory } from "@/components/PhaseHistory";
import { ProjectDetails } from "@/components/ProjectDetails";
import { ProjectOwnerActions } from "@/components/ProjectOwnerActions";
import { ReviewForm } from "@/components/ReviewForm";
import { Section } from "@/components/Section";
import { StatusBadge } from "@/components/StatusBadge";
import { getDictionary, isProjectNotice } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getPhaseHistory, requireProject } from "@/lib/project-store";
import { getProfile } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.projectPage} | ${text.siteName}` };
}

/** Everything about one project, and what this person can do with it. */
export default async function ProjectPage({ params, searchParams }: PageProps<"/projects/[id]">) {
  const [{ id }, { done }] = await Promise.all([params, searchParams]);
  const [language, profile, project] = await Promise.all([
    getLanguage(),
    getProfile(),
    requireProject(id),
  ]);
  const history = await getPhaseHistory(project.id);
  const text = getDictionary(language);
  const isLeader = profile?.role === "team_leader";
  const isOpen = project.status !== "cancelled";

  return (
    <FormPage
      title={project.title[language]}
      badge={<StatusBadge status={project.status} language={language} />}
      back={{ href: "/projects", label: text.submit.back }}
    >
      {isProjectNotice(done) && <Notice kind="success">{text.projectNotices[done]}</Notice>}
      <ProjectDetails language={language} project={project} showSubmitter={isLeader} />
      {isOpen && profile?.role === "engineer" && (
        <ProjectOwnerActions language={language} id={project.id} />
      )}
      {isOpen && isLeader && (
        <Section
          title={project.status === "pending" ? text.review.heading : text.review.changeHeading}
          intro={text.review.intro}
        >
          <ReviewForm key={project.updatedAt} language={language} project={project} />
        </Section>
      )}
      {history && <PhaseHistory language={language} history={history} />}
    </FormPage>
  );
}
