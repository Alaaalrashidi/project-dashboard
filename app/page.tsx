import { NeedsAttention } from "@/components/NeedsAttention";
import { Notice } from "@/components/Notice";
import { ProjectTotals } from "@/components/ProjectTotals";
import { StatusSummary } from "@/components/StatusSummary";
import { Welcome } from "@/components/Welcome";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getProjects } from "@/lib/project-store";
import { getProfile } from "@/lib/session";

/** Greets the person and shows only what is waiting for them. */
export default async function HomePage() {
  const [language, profile, projects] = await Promise.all([
    getLanguage(),
    getProfile(),
    getProjects(),
  ]);
  const text = getDictionary(language);
  if (!profile) return <Notice kind="error">{text.account.profileFailed}</Notice>;
  const Totals = profile.role === "team_leader" ? StatusSummary : ProjectTotals;

  return (
    <>
      <Welcome language={language} name={profile.name} role={profile.role} current="home" />
      {projects ? (
        <>
          <Totals language={language} projects={projects} />
          <NeedsAttention language={language} role={profile.role} projects={projects} />
        </>
      ) : (
        <Notice kind="error">{text.loadFailed}</Notice>
      )}
    </>
  );
}
