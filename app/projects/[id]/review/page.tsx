import type { Metadata } from "next";
import { FormPage } from "@/components/FormPage";
import { ProjectCard } from "@/components/ProjectCard";
import { ReviewForm } from "@/components/ReviewForm";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { requireOpenProject } from "@/lib/project-store";
import { requireRole } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.review.heading} | ${text.siteName}` };
}

export default async function ReviewProjectPage({ params }: PageProps<"/projects/[id]/review">) {
  await requireRole("team_leader");
  const project = await requireOpenProject((await params).id);
  const language = await getLanguage();
  const text = getDictionary(language);

  return (
    <FormPage title={text.review.heading} intro={text.review.intro} back={text.submit.back}>
      <ProjectCard language={language} project={project} showSubmitter />
      <ReviewForm key={project.updatedAt} language={language} project={project} />
    </FormPage>
  );
}
