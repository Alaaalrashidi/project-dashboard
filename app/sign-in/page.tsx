import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { SignInForm } from "@/components/SignInForm";
import { getDictionary, isSignInNotice } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { findUser } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.account.signIn} | ${text.siteName}`, description: text.account.signInIntro };
}

export default async function SignInPage({ searchParams }: PageProps<"/sign-in">) {
  const [language, user, { notice }] = await Promise.all([getLanguage(), findUser(), searchParams]);
  if (user) redirect("/");
  const text = getDictionary(language).account;

  return (
    <FormPage title={text.signIn} intro={text.signInIntro} size="small">
      {isSignInNotice(notice) && (
        <Notice kind={notice === "linkFailed" ? "error" : "success"}>{text.notices[notice]}</Notice>
      )}
      <SignInForm language={language} />
    </FormPage>
  );
}
