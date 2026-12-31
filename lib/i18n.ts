import type { AccountFailure, SignUpField, SignUpFieldError } from "./account-form";
import type { Weekday } from "./hijri";
import type { ProjectField, ProjectFieldError } from "./project-form";
import type { Phase, ProjectStatus, Role } from "./projects";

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

const signInNotices = ["checkEmail", "confirmed", "linkFailed", "deleted"] as const;
export type SignInNotice = (typeof signInNotices)[number];

export function isSignInNotice(value: unknown): value is SignInNotice {
  return signInNotices.includes(value as SignInNotice);
}

const projectNotices = ["submitted", "updated", "cancelled", "approved", "returned"] as const;
export type ProjectNotice = (typeof projectNotices)[number];

export function isProjectNotice(value: unknown): value is ProjectNotice {
  return projectNotices.includes(value as ProjectNotice);
}

export type Dictionary = {
  siteName: string;
  /** Name of the other language, written in that language. */
  switchTo: string;
  intro: string;
  nav: { label: string; home: string; projects: string };
  home: {
    /** Written before the person's name. */
    greeting: string;
    attention: Record<Role, string>;
    nothing: Record<Role, string>;
    seeAll: string;
    back: string;
  };
  /** Projects by status, for the Team Leader and for an engineer. */
  summary: { title: string; ownTitle: string; ofProjects: string; see: string };
  projectPage: string;
  backToProject: string;
  phaseHistory: string;
  roles: Record<Role, string>;
  dashboards: Record<Role, { heading: string; intro: string; empty: string }>;
  statuses: Record<ProjectStatus, string>;
  projectNotices: Record<ProjectNotice, string>;
  actions: { edit: string; cancel: string };
  editPage: { heading: string; intro: string; save: string };
  cancelPage: { heading: string; intro: string; confirm: string; keep: string; failed: string };
  review: {
    heading: string;
    /** Used once there is a decision. */
    changeHeading: string;
    intro: string;
    comment: string;
    commentHint: string;
    approve: string;
    return: string;
    errors: Record<"required" | "tooLong", string>;
    failures: Record<"changed" | "unavailable", string>;
  };
  projectCount: string;
  activeCost: string;
  searchLabel: string;
  searchPlaceholder: string;
  statusFilter: string;
  all: string;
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
    status: string;
    comment: string;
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
  account: {
    signIn: string;
    signInIntro: string;
    signUp: string;
    signUpIntro: string;
    noAccount: string;
    haveAccount: string;
    working: string;
    choose: string;
    labels: Record<SignUpField, string>;
    hints: Partial<Record<SignUpField, string>>;
    errors: Record<SignUpFieldError, string>;
    failures: Record<AccountFailure, string>;
    checkFields: string;
    notices: Record<SignInNotice, string>;
    profile: string;
    role: string;
    profileFailed: string;
    signOut: string;
    deleteAccount: string;
    deleteTitle: string;
    deleteWarning: string;
    wrongPassword: string;
    deleteForever: string;
    cancel: string;
  };
  photo: {
    title: string;
    whoSees: Record<Role, string>;
    upload: string;
    change: string;
    remove: string;
    results: Record<"saved" | "removed" | "notPicture" | "failed", string>;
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
  };
};

const dictionaries: Record<Language, Dictionary> = {
  en: {
    siteName: "Project Dashboard",
    switchTo: "العربية",
    intro: "Project details submitted by Senior Engineers to the Team Leader.",
    nav: { label: "Main menu", home: "Home", projects: "Projects" },
    home: {
      greeting: "Hi,",
      attention: { engineer: "Returned to you", team_leader: "Waiting for your review" },
      nothing: {
        engineer: "No projects have been returned to you.",
        team_leader: "No projects are waiting for your review.",
      },
      seeAll: "See all projects",
      back: "Back to Home",
    },
    summary: {
      title: "Projects by status",
      ownTitle: "My projects by status",
      ofProjects: "of projects",
      see: "See projects",
    },
    projectPage: "Project details",
    backToProject: "Back to the project",
    phaseHistory: "Phase history",
    roles: { engineer: "Senior Engineer", team_leader: "Team Leader" },
    dashboards: {
      engineer: {
        heading: "My projects",
        intro: "Projects you submitted to the Team Leader. Only you and the Team Leader see them.",
        empty: "You have no projects yet. Submit your first one to see it here.",
      },
      team_leader: {
        heading: "All projects",
        intro: "Projects submitted by all Senior Engineers. Approve each one, or return it.",
        empty: "No projects have been submitted yet.",
      },
    },
    statuses: {
      pending: "Waiting for review",
      approved: "Approved",
      returned: "Returned",
      cancelled: "Cancelled",
    },
    projectNotices: {
      submitted: "Project submitted to the Team Leader.",
      updated: "Changes saved and sent to the Team Leader for review.",
      cancelled: "Project cancelled.",
      approved: "Project approved.",
      returned: "Project returned to the engineer.",
    },
    actions: {
      edit: "Edit",
      cancel: "Cancel project",
    },
    editPage: {
      heading: "Edit project",
      intro: "Saving sends the project back to the Team Leader for review.",
      save: "Save changes",
    },
    cancelPage: {
      heading: "Cancel this project?",
      intro:
        "It stays in the list as cancelled. You will not be able to edit it or bring it back.",
      confirm: "Yes, cancel project",
      keep: "No, keep it",
      failed: "The project was not cancelled. Go back to your projects and try again.",
    },
    review: {
      heading: "Review project",
      changeHeading: "Change your decision",
      intro: "Check the details, then approve the project or return it to the engineer.",
      comment: "Comment for the engineer",
      commentHint: "Needed when you return a project. Up to 500 characters.",
      approve: "Approve",
      return: "Return to engineer",
      errors: {
        required: "Write what the engineer should change.",
        tooLong: "Use 500 characters or fewer.",
      },
      failures: {
        changed:
          "Your decision was not saved, because this project changed while you had it open. Refresh the page and check it again.",
        unavailable: "Your decision could not be saved. Try again in a moment.",
      },
    },
    projectCount: "Projects",
    activeCost: "Combined cost, without cancelled",
    searchLabel: "Search projects",
    searchPlaceholder: "Title, owner or engineer",
    statusFilter: "Filter by status",
    all: "All",
    noResults: "No projects match your search and filters.",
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
      status: "Status",
      comment: "Team Leader's comment",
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
    account: {
      signIn: "Sign in",
      signInIntro: "Use your email and password to open the dashboard.",
      signUp: "Sign up",
      signUpIntro: "Create your account to view and submit projects. Every field is required.",
      noAccount: "No account yet?",
      haveAccount: "Already have an account?",
      working: "Please wait…",
      choose: "Choose one",
      labels: {
        name: "Name",
        email: "Email",
        password: "Password",
        department: "Department",
        birthDate: "Date of birth",
        phone: "Phone number",
      },
      hints: { password: "At least 8 characters", phone: "8 digits, for example 5000 0000" },
      errors: {
        required: "Fill in this field.",
        nameLength: "Use 100 characters or fewer.",
        email: "Enter a full email address, for example name@example.com.",
        emailRefused: "This email address cannot be used. Use one that can receive emails.",
        password: "Use at least 8 characters, and no more than 72.",
        weakPassword: "This password is too easy to guess. Choose a stronger one.",
        choice: "Choose one from the list.",
        birthDate: "Enter a full date of birth that is not in the future.",
        phone: "Enter an 8-digit phone number.",
      },
      failures: {
        wrongDetails: "The email or password is not correct.",
        notConfirmed: "Confirm your email first. Open the link we sent you, then sign in.",
        emailNotAllowed:
          "We cannot send a confirmation email to this address yet. Ask the site owner for help.",
        emailLimit:
          "Your account was not created, because too many confirmation emails were sent. Wait an hour, then sign up again.",
        tooMany: "Too many tries in a short time. Wait a while, then try again.",
        unavailable: "This is not working right now. Try again in a moment.",
      },
      checkFields: "Your account was not created. Check the marked fields.",
      notices: {
        checkEmail: "Almost done. Open the link we sent to your email, then sign in.",
        confirmed: "Your email is confirmed. You can sign in now.",
        linkFailed: "This link did not work. It may be old or already used. Try signing in.",
        deleted: "Your account was deleted.",
      },
      profile: "Profile",
      role: "Role",
      profileFailed: "Your profile could not be loaded. Refresh the page to try again.",
      signOut: "Log out",
      deleteAccount: "Delete account",
      deleteTitle: "Delete your account?",
      deleteWarning:
        "Your personal details and photo will be deleted and cannot be brought back. Your projects stay and show “Deleted user”. Enter your password to continue.",
      wrongPassword: "The password is not correct. Your account was not deleted.",
      deleteForever: "Delete my account",
      cancel: "Keep my account",
    },
    photo: {
      title: "Profile photo",
      whoSees: {
        engineer: "Only you and the Team Leader can see your photo.",
        team_leader: "Only you can see your photo.",
      },
      upload: "Upload a photo",
      change: "Change photo",
      remove: "Remove photo",
      results: {
        saved: "Your photo is saved.",
        removed: "Your photo is removed.",
        notPicture: "This file cannot be used. Choose a JPG, PNG or WebP picture.",
        failed: "This did not work. Check your connection, then try again.",
      },
    },
    submit: {
      link: "Submit a project",
      heading: "Submit a project",
      intro: "Enter the project details to send them to the Team Leader. Every field is required.",
      back: "Back to projects",
      labels: {
        titleEn: "Project title in English",
        titleAr: "Project title in Arabic",
        owner: "Project owner",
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
      checkFields: "The project was not saved. Check the marked fields.",
      saveFailed: "The project could not be saved. Your entries are still here, so try again.",
      unavailable: "The form is not available right now. Refresh the page to try again.",
    },
  },
  ar: {
    siteName: "لوحة المشاريع",
    switchTo: "English",
    nav: { label: "القائمة الرئيسية", home: "الرئيسية", projects: "المشاريع" },
    home: {
      greeting: "مرحباً،",
      attention: { engineer: "مشاريع مُعادة إليك", team_leader: "بانتظار مراجعتك" },
      nothing: {
        engineer: "لا توجد مشاريع مُعادة إليك.",
        team_leader: "لا توجد مشاريع بانتظار مراجعتك.",
      },
      seeAll: "عرض كل المشاريع",
      back: "العودة إلى الرئيسية",
    },
    summary: {
      title: "المشاريع حسب الحالة",
      ownTitle: "مشاريعي حسب الحالة",
      ofProjects: "من المشاريع",
      see: "عرض المشاريع",
    },
    projectPage: "تفاصيل المشروع",
    backToProject: "العودة إلى المشروع",
    phaseHistory: "سجل المراحل",
    roles: { engineer: "كبير مهندسين", team_leader: "رئيس الفريق" },
    dashboards: {
      engineer: {
        heading: "مشاريعي",
        intro: "المشاريع التي قدمتها إلى رئيس الفريق. لا يراها غيرك وغير رئيس الفريق.",
        empty: "ليس لديك مشاريع بعد. قدّم مشروعك الأول ليظهر هنا.",
      },
      team_leader: {
        heading: "جميع المشاريع",
        intro: "المشاريع المقدمة من جميع كبار المهندسين. اعتمد كل مشروع أو أعده.",
        empty: "لم يتم تقديم أي مشاريع بعد.",
      },
    },
    statuses: {
      pending: "بانتظار المراجعة",
      approved: "معتمد",
      returned: "مُعاد",
      cancelled: "ملغى",
    },
    projectNotices: {
      submitted: "تم تقديم المشروع إلى رئيس الفريق.",
      updated: "تم حفظ التعديلات وإرسالها إلى رئيس الفريق للمراجعة.",
      cancelled: "تم إلغاء المشروع.",
      approved: "تم اعتماد المشروع.",
      returned: "تمت إعادة المشروع إلى المهندس.",
    },
    actions: {
      edit: "تعديل",
      cancel: "إلغاء المشروع",
    },
    editPage: {
      heading: "تعديل المشروع",
      intro: "عند الحفظ يعود المشروع إلى رئيس الفريق للمراجعة.",
      save: "حفظ التعديلات",
    },
    cancelPage: {
      heading: "هل تريد إلغاء هذا المشروع؟",
      intro: "سيبقى في القائمة كمشروع ملغى، ولن تتمكن من تعديله أو استعادته.",
      confirm: "نعم، ألغِ المشروع",
      keep: "لا، أبقِ المشروع",
      failed: "لم يتم إلغاء المشروع. ارجع إلى مشاريعك وحاول مرة أخرى.",
    },
    review: {
      heading: "مراجعة المشروع",
      changeHeading: "تغيير قرارك",
      intro: "راجع التفاصيل، ثم اعتمد المشروع أو أعده إلى المهندس.",
      comment: "تعليق للمهندس",
      commentHint: "مطلوب عند إعادة المشروع. بحد أقصى 500 حرف.",
      approve: "اعتماد",
      return: "إعادة إلى المهندس",
      errors: {
        required: "اكتب ما يجب على المهندس تعديله.",
        tooLong: "استخدم 500 حرف أو أقل.",
      },
      failures: {
        changed: "لم يُحفظ قرارك لأن المشروع تغيّر أثناء عرضه. حدّث الصفحة وراجعه مرة أخرى.",
        unavailable: "تعذر حفظ قرارك. حاول مرة أخرى بعد قليل.",
      },
    },
    intro: "تفاصيل المشاريع المقدمة من كبار المهندسين إلى رئيس الفريق.",
    projectCount: "عدد المشاريع",
    activeCost: "إجمالي التكاليف دون الملغاة",
    searchLabel: "البحث في المشاريع",
    searchPlaceholder: "العنوان أو المالك أو المهندس",
    statusFilter: "التصفية حسب الحالة",
    all: "الكل",
    noResults: "لا توجد مشاريع تطابق البحث والتصفية المحددة.",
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
      status: "الحالة",
      comment: "تعليق رئيس الفريق",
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
    account: {
      signIn: "تسجيل الدخول",
      signInIntro: "استخدم بريدك الإلكتروني وكلمة المرور لفتح لوحة المشاريع.",
      signUp: "إنشاء حساب",
      signUpIntro: "أنشئ حسابك لعرض المشاريع وتقديمها. جميع الحقول مطلوبة.",
      noAccount: "ليس لديك حساب؟",
      haveAccount: "لديك حساب بالفعل؟",
      working: "يرجى الانتظار…",
      choose: "اختر من القائمة",
      labels: {
        name: "الاسم",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        department: "الإدارة",
        birthDate: "تاريخ الميلاد",
        phone: "رقم الهاتف",
      },
      hints: { password: "8 أحرف على الأقل", phone: "8 أرقام، مثال: 50000000" },
      errors: {
        required: "املأ هذا الحقل.",
        nameLength: "استخدم 100 حرف أو أقل.",
        email: "أدخل بريدًا إلكترونيًا كاملًا، مثال: name@example.com",
        emailRefused: "لا يمكن استخدام هذا البريد. استخدم بريدًا يستقبل الرسائل.",
        password: "استخدم 8 أحرف على الأقل، وبحد أقصى 72.",
        weakPassword: "كلمة المرور سهلة التخمين. اختر كلمة أقوى.",
        choice: "اختر من القائمة.",
        birthDate: "أدخل تاريخ ميلاد كاملًا لا يقع في المستقبل.",
        phone: "أدخل رقم هاتف من 8 أرقام.",
      },
      failures: {
        wrongDetails: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        notConfirmed: "أكّد بريدك الإلكتروني أولًا. افتح الرابط الذي أرسلناه إليك ثم سجّل الدخول.",
        emailNotAllowed:
          "لا يمكننا إرسال رسالة تأكيد إلى هذا العنوان حاليًا. اطلب المساعدة من مالك الموقع.",
        emailLimit:
          "لم يتم إنشاء حسابك لأن عددًا كبيرًا من رسائل التأكيد أُرسل. انتظر ساعة ثم سجّل مرة أخرى.",
        tooMany: "محاولات كثيرة خلال وقت قصير. انتظر قليلًا ثم حاول مرة أخرى.",
        unavailable: "الخدمة لا تعمل حاليًا. حاول مرة أخرى بعد قليل.",
      },
      checkFields: "لم يتم إنشاء حسابك. راجع الحقول المحددة.",
      notices: {
        checkEmail: "بقيت خطوة واحدة. افتح الرابط الذي أرسلناه إلى بريدك ثم سجّل الدخول.",
        confirmed: "تم تأكيد بريدك الإلكتروني. يمكنك تسجيل الدخول الآن.",
        linkFailed: "لم يعمل هذا الرابط. قد يكون قديمًا أو مستخدمًا من قبل. جرّب تسجيل الدخول.",
        deleted: "تم حذف حسابك.",
      },
      profile: "الملف الشخصي",
      role: "الدور",
      profileFailed: "تعذر تحميل ملفك الشخصي. حدّث الصفحة للمحاولة مرة أخرى.",
      signOut: "تسجيل الخروج",
      deleteAccount: "حذف الحساب",
      deleteTitle: "هل تريد حذف حسابك؟",
      deleteWarning:
        "ستُحذف بياناتك الشخصية وصورتك ولا يمكن استرجاعها. ستبقى مشاريعك ويظهر عليها «مستخدم محذوف». أدخل كلمة المرور للمتابعة.",
      wrongPassword: "كلمة المرور غير صحيحة. لم يتم حذف حسابك.",
      deleteForever: "احذف حسابي",
      cancel: "الاحتفاظ بحسابي",
    },
    photo: {
      title: "الصورة الشخصية",
      whoSees: {
        engineer: "أنت ورئيس الفريق فقط يمكنكما رؤية صورتك.",
        team_leader: "أنت فقط يمكنك رؤية صورتك.",
      },
      upload: "إضافة صورة",
      change: "تغيير الصورة",
      remove: "حذف الصورة",
      results: {
        saved: "تم حفظ صورتك.",
        removed: "تم حذف صورتك.",
        notPicture: "لا يمكن استخدام هذا الملف. اختر صورة بصيغة JPG أو PNG أو WebP.",
        failed: "لم تنجح العملية. تحقق من الاتصال ثم حاول مرة أخرى.",
      },
    },
    submit: {
      link: "تقديم مشروع",
      heading: "تقديم مشروع",
      intro: "أدخل تفاصيل المشروع لإرسالها إلى رئيس الفريق. جميع الحقول مطلوبة.",
      back: "العودة إلى المشاريع",
      labels: {
        titleEn: "عنوان المشروع بالإنجليزية",
        titleAr: "عنوان المشروع بالعربية",
        owner: "مالك المشروع",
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
      checkFields: "لم يتم حفظ المشروع. راجع الحقول المحددة.",
      saveFailed: "تعذر حفظ المشروع. بياناتك ما زالت هنا، حاول مرة أخرى.",
      unavailable: "النموذج غير متاح حاليًا. حدّث الصفحة للمحاولة مرة أخرى.",
    },
  },
};

export function getDictionary(language: Language) {
  return dictionaries[language];
}
