import { HomeHeading } from "@/components/HomeHeading";
import { NeedsAttention } from "@/components/NeedsAttention";
import { Notice } from "@/components/Notice";
import { StatusSummary } from "@/components/StatusSummary";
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
  const isLeader = profile?.role === "team_leader";
  if (!profile) return <Notice kind="error">{text.account.profileFailed}</Notice>;

  return (
    <>
      <HomeHeading
        language={language}
        name={profile.name}
        role={profile.role}
        projects={isLeader ? null : projects}
      />
      {isLeader && projects && <StatusSummary language={language} projects={projects} />}
      {projects ? (
        <NeedsAttention language={language} role={profile.role} projects={projects} />
      ) : (
        <Notice kind="error">{text.loadFailed}</Notice>
      )}
    </>
  );
}
