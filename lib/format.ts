import type { Language } from "./i18n";

const locales: Record<Language, string> = {
  en: "en-GB",
  ar: "ar-KW-u-nu-latn",
};

export function formatDate(isoDate: string, language: Language) {
  return new Intl.DateTimeFormat(locales[language], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}

export function formatCost(amount: number, language: Language) {
  const number = new Intl.NumberFormat(locales[language]).format(amount);
  return language === "ar" ? `${number} د.ك` : `KWD ${number}`;
}
