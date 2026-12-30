import type { Metadata } from "next";
import { AccountButtons } from "@/components/AccountButtons";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { ProfileDetails } from "@/components/ProfileDetails";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getProfile } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.account.profile} | ${text.siteName}` };
}

export default async function ProfilePage() {
  const [language, profile] = await Promise.all([getLanguage(), getProfile()]);
  const text = getDictionary(language);

  return (
    <FormPage title={text.account.profile} back={text.submit.back}>
      {profile ? (
        <ProfileDetails language={language} profile={profile} />
      ) : (
        <Notice kind="error">{text.account.profileFailed}</Notice>
      )}
      <AccountButtons language={language} />
    </FormPage>
  );
}
