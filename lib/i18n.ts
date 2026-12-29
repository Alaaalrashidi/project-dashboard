import type { Weekday } from "./hijri";
import type { ProjectField, ProjectFieldError } from "./project-form";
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
  loadFailed: string;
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
  weekdays: Record<Weekday, string>;
  hijri: {
    /** Shown before a date is chosen. */
    prompt: string;
    loading: string;
    failed: string;
    /** Marks the year as Hijri. */
    era: string;
    comma: string;
  };
  submit: {
    link: string;
    heading: string;
    intro: string;
    back: string;
    labels: Record<ProjectField, string>;
    hints: Partial<Record<ProjectField, string>>;
    choose: string;
    send: string;
    sending: string;
    errors: Record<ProjectFieldError, string>;
    checkFields: string;
    saveFailed: string;
    unavailable: string;
    success: string;
  };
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
    loadFailed: "The projects could not be loaded. Refresh the page to try again.",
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
    weekdays: {
      Sunday: "Sunday",
      Monday: "Monday",
      Tuesday: "Tuesday",
      Wednesday: "Wednesday",
      Thursday: "Thursday",
      Friday: "Friday",
      Saturday: "Saturday",
    },
    hijri: {
      prompt: "Choose a date to see its day and Hijri date.",
      loading: "Getting the Hijri date…",
      failed: "The Hijri date is not available right now. You can still submit the project.",
      era: "AH",
      comma: ",",
    },
    submit: {
      link: "Submit a project",
      heading: "Submit a project",
      intro: "Enter the project details to send them to the Team Leader. Every field is required.",
      back: "All projects",
      labels: {
        titleEn: "Project title in English",
        titleAr: "Project title in Arabic",
        owner: "Project owner",
        engineer: "Submitted by",
        startDate: "Commencement date",
        completionDate: "Completion date",
        cost: "Total cost (KWD)",
        phase: "Phase",
      },
      hints: { cost: "Numbers only, for example 250,000" },
      choose: "Choose one",
      send: "Submit project",
      sending: "Submitting…",
      errors: {
        required: "Fill in this field.",
        tooLong: "Use 120 characters or fewer.",
        choice: "Choose one from the list.",
        date: "Enter a full date between 2000 and 2100.",
        dateOrder: "The completion date must be after the commencement date.",
        cost: "Enter a cost above 0 using numbers only.",
      },
      checkFields: "The project was not submitted. Check the marked fields.",
      saveFailed: "The project could not be saved. Your entries are still here, so try again.",
      unavailable: "The form is not available right now. Refresh the page to try again.",
      success: "Project submitted to the Team Leader:",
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
    loadFailed: "تعذر تحميل المشاريع. حدّث الصفحة للمحاولة مرة أخرى.",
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
    weekdays: {
      Sunday: "الأحد",
      Monday: "الاثنين",
      Tuesday: "الثلاثاء",
      Wednesday: "الأربعاء",
      Thursday: "الخميس",
      Friday: "الجمعة",
      Saturday: "السبت",
    },
    hijri: {
      prompt: "اختر تاريخًا لعرض اليوم والتاريخ الهجري.",
      loading: "جارٍ جلب التاريخ الهجري…",
      failed: "التاريخ الهجري غير متاح حاليًا. يمكنك تقديم المشروع رغم ذلك.",
      era: "هـ",
      comma: "،",
    },
    submit: {
      link: "تقديم مشروع",
      heading: "تقديم مشروع",
      intro: "أدخل تفاصيل المشروع لإرسالها إلى رئيس الفريق. جميع الحقول مطلوبة.",
      back: "جميع المشاريع",
      labels: {
        titleEn: "عنوان المشروع بالإنجليزية",
        titleAr: "عنوان المشروع بالعربية",
        owner: "مالك المشروع",
        engineer: "مقدم من",
        startDate: "تاريخ البدء",
        completionDate: "تاريخ الإنجاز",
        cost: "التكلفة الإجمالية (د.ك)",
        phase: "المرحلة",
      },
      hints: { cost: "أرقام فقط، مثال: 250,000" },
      choose: "اختر من القائمة",
      send: "تقديم المشروع",
      sending: "جارٍ التقديم…",
      errors: {
        required: "املأ هذا الحقل.",
        tooLong: "استخدم 120 حرفًا أو أقل.",
        choice: "اختر من القائمة.",
        date: "أدخل تاريخًا كاملًا بين عامي 2000 و2100.",
        dateOrder: "يجب أن يكون تاريخ الإنجاز بعد تاريخ البدء.",
        cost: "أدخل تكلفة أكبر من 0 باستخدام الأرقام فقط.",
      },
      checkFields: "لم يتم تقديم المشروع. راجع الحقول المحددة.",
      saveFailed: "تعذر حفظ المشروع. بياناتك ما زالت هنا، حاول مرة أخرى.",
      unavailable: "النموذج غير متاح حاليًا. حدّث الصفحة للمحاولة مرة أخرى.",
      success: "تم تقديم المشروع إلى رئيس الفريق:",
    },
  },
};

export function getDictionary(language: Language) {
  return dictionaries[language];
}
