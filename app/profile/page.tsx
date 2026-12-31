import type { Metadata } from "next";
import { DeleteAccount } from "@/components/DeleteAccount";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { ProfileDetails } from "@/components/ProfileDetails";
import { ProfilePhoto } from "@/components/ProfilePhoto";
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
    <FormPage title={text.account.profile} back={{ href: "/", label: text.home.back }}>
      {profile ? (
        <>
          <ProfilePhoto
            language={language}
            name={profile.name}
            photo={profile.photo}
            role={profile.role}
          />
          <ProfileDetails language={language} profile={profile} />
        </>
      ) : (
        <Notice kind="error">{text.account.profileFailed}</Notice>
      )}
      <DeleteAccount language={language} />
    </FormPage>
  );
}
