import { formatDate } from "@/lib/format";
import { getDictionary, type Language } from "@/lib/i18n";
import type { Profile } from "@/lib/session";
import { Field } from "./Field";
import styles from "./ProfileDetails.module.css";

export function ProfileDetails({ language, profile }: { language: Language; profile: Profile }) {
  const { roles, account } = getDictionary(language);
  const labels = account.labels;

  return (
    <dl className={styles.details}>
      <Field label={labels.name}>{profile.name}</Field>
      <Field label={account.role}>{roles[profile.role]}</Field>
      <Field label={labels.email}>
        <bdi dir="ltr">{profile.email}</bdi>
      </Field>
      <Field label={labels.department}>{profile.department[language]}</Field>
      <Field label={labels.birthDate}>{formatDate(profile.birthDate, language)}</Field>
      <Field label={labels.phone}>
        <bdi dir="ltr">+965 {profile.phone.replace(/(\d{4})(\d{4})/, "$1 $2")}</bdi>
      </Field>
    </dl>
  );
}
