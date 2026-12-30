import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FormPage } from "@/components/FormPage";
import { Notice } from "@/components/Notice";
import { SignUpForm } from "@/components/SignUpForm";
import { getDictionary } from "@/lib/i18n";
import { getLanguage } from "@/lib/language";
import { getDepartments } from "@/lib/project-store";
import { findUser } from "@/lib/session";

export async function generateMetadata(): Promise<Metadata> {
  const text = getDictionary(await getLanguage());
  return { title: `${text.account.signUp} | ${text.siteName}`, description: text.account.signUpIntro };
}

export default async function SignUpPage() {
  const [language, user, departments] = await Promise.all([
    getLanguage(),
    findUser(),
    getDepartments(),
  ]);
  if (user) redirect("/");
  const text = getDictionary(language);

  return (
    <FormPage title={text.account.signUp} intro={text.account.signUpIntro}>
      {departments ? (
        <SignUpForm language={language} departments={departments} />
      ) : (
        <Notice kind="error">{text.submit.unavailable}</Notice>
      )}
    </FormPage>
  );
}
