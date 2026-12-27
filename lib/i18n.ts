import type { Phase } from "./projects";

export const languages = ["en", "ar"] as const;
export type Language = (typeof languages)[number];

/** A piece of text written in both languages. */
export type Localized = Record<Language, string>;

export const LANGUAGE_COOKIE = "language";
export const DEFAULT_LANGUAGE: Language = "en";

export function isLanguage(value: unknown): value is Language {
  return languages.includes(value as Language);
}

export function directionOf(language: Language) {
  return language === "ar" ? "rtl" : "ltr";
}

export type Dictionary = {
  siteName: string;
  /** Name of the other language, written in that language. */
  switchTo: string;
  heading: string;
  intro: string;
  projectCount: string;
  totalCost: string;
  searchLabel: string;
  searchPlaceholder: string;
  filterLabel: string;
  allPhases: string;
  noResults: string;
  clearFilters: string;
  sampleData: string;
  fields: {
    title: string;
    owner: string;
    submittedBy: string;
    start: string;
    completion: string;
    cost: string;
    phase: string;
  };
  phases: Record<Phase, string>;
};

const dictionaries: Record<Language, Dictionary> = {
  en: {
    siteName: "Project Dashboard",
    switchTo: "العربية",
    heading: "All projects",
    intro: "Project details submitted by Senior Engineers to the Team Leader.",
    projectCount: "Projects",
    totalCost: "Combined cost",
    searchLabel: "Search projects",
    searchPlaceholder: "Title, owner or engineer",
    filterLabel: "Filter by phase",
    allPhases: "All",
    noResults: "No projects match your search and phase.",
    clearFilters: "Show all projects",
    sampleData: "All projects, people and costs shown here are made up.",
    fields: {
      title: "Project title",
      owner: "Project owner",
      submittedBy: "Submitted by",
      start: "Commencement date",
      completion: "Completion date",
      cost: "Total cost",
      phase: "Phase",
    },
    phases: {
      planning: "Planning",
      design: "Design",
      execution: "Execution",
      handover: "Handover",
      completed: "Completed",
    },
  },
  ar: {
    siteName: "لوحة المشاريع",
    switchTo: "English",
    heading: "جميع المشاريع",
    intro: "تفاصيل المشاريع المقدمة من كبار المهندسين إلى رئيس الفريق.",
    projectCount: "عدد المشاريع",
    totalCost: "إجمالي التكاليف",
    searchLabel: "البحث في المشاريع",
    searchPlaceholder: "العنوان أو المالك أو المهندس",
    filterLabel: "التصفية حسب المرحلة",
    allPhases: "الكل",
    noResults: "لا توجد مشاريع تطابق البحث والمرحلة المحددة.",
    clearFilters: "عرض جميع المشاريع",
    sampleData: "جميع المشاريع والأشخاص والتكاليف المعروضة هنا غير حقيقية.",
    fields: {
      title: "عنوان المشروع",
      owner: "مالك المشروع",
      submittedBy: "مقدم من",
      start: "تاريخ البدء",
      completion: "تاريخ الإنجاز",
      cost: "التكلفة الإجمالية",
      phase: "المرحلة",
    },
    phases: {
      planning: "التخطيط",
      design: "التصميم",
      execution: "التنفيذ",
      handover: "التسليم",
      completed: "مكتمل",
    },
  },
};

export function getDictionary(language: Language) {
  return dictionaries[language];
}
