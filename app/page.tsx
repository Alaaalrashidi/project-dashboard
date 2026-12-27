import { PageHeading } from "@/components/PageHeading";
import { ProjectBrowser } from "@/components/ProjectBrowser";
import { getLanguage } from "@/lib/language";
import { projects } from "@/lib/projects";

export default async function HomePage() {
  const language = await getLanguage();

  return (
    <>
      <PageHeading language={language} projects={projects} />
      <ProjectBrowser language={language} projects={projects} />
    </>
  );
}
