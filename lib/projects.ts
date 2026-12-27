import type { Localized } from "./i18n";

/** Phases in the order a project moves through them. */
export const phases = ["planning", "design", "execution", "handover", "completed"] as const;
export type Phase = (typeof phases)[number];

export type Project = {
  id: string;
  title: Localized;
  owner: Localized;
  submittedBy: Localized;
  /** ISO dates, for example 2026-03-01. */
  startDate: string;
  completionDate: string;
  /** Total cost in Kuwaiti dinars. */
  cost: number;
  phase: Phase;
};

const engineer = (number: string): Localized => ({
  en: `Senior Engineer ${number}`,
  ar: `كبير مهندسين ${number}`,
});

/** The Senior Engineers who can be chosen on the submit form. */
export const engineers = {
  "01": engineer("01"),
  "02": engineer("02"),
  "03": engineer("03"),
  "04": engineer("04"),
  "05": engineer("05"),
} satisfies Record<string, Localized>;

export const owners = {
  roads: { en: "Roads Department", ar: "إدارة الطرق" },
  buildings: { en: "Buildings Department", ar: "إدارة المباني" },
  water: { en: "Water Department", ar: "إدارة المياه" },
  power: { en: "Power Department", ar: "إدارة الطاقة" },
  parks: { en: "Parks Department", ar: "إدارة الحدائق" },
} satisfies Record<string, Localized>;

// Made-up data only. Never put real names or civil IDs here.
export const sampleProjects: Project[] = [
  { id: "p01", title: { en: "Coastal Road Resurfacing", ar: "إعادة رصف الطريق الساحلي" }, owner: owners.roads, submittedBy: engineer("01"), startDate: "2026-02-01", completionDate: "2027-05-31", cost: 2450000, phase: "execution" },
  { id: "p02", title: { en: "District Library Building", ar: "مبنى مكتبة الحي" }, owner: owners.buildings, submittedBy: engineer("02"), startDate: "2026-09-15", completionDate: "2028-03-30", cost: 3875000, phase: "design" },
  { id: "p03", title: { en: "North Pumping Station Upgrade", ar: "تطوير محطة الضخ الشمالية" }, owner: owners.water, submittedBy: engineer("03"), startDate: "2025-04-10", completionDate: "2027-01-20", cost: 1620000, phase: "handover" },
  { id: "p04", title: { en: "Solar Carport Pilot", ar: "المشروع التجريبي لمظلات السيارات الشمسية" }, owner: owners.power, submittedBy: engineer("04"), startDate: "2025-01-05", completionDate: "2026-06-30", cost: 740000, phase: "completed" },
  { id: "p05", title: { en: "Central Park Irrigation Network", ar: "شبكة ري الحديقة المركزية" }, owner: owners.parks, submittedBy: engineer("02"), startDate: "2027-02-14", completionDate: "2027-12-15", cost: 395000, phase: "planning" },
  { id: "p06", title: { en: "Pedestrian Bridge at Junction 7", ar: "جسر المشاة عند التقاطع 7" }, owner: owners.roads, submittedBy: engineer("05"), startDate: "2026-06-01", completionDate: "2027-08-31", cost: 980000, phase: "execution" },
  { id: "p07", title: { en: "Staff Training Centre Renovation", ar: "تجديد مركز تدريب الموظفين" }, owner: owners.buildings, submittedBy: engineer("01"), startDate: "2024-10-20", completionDate: "2026-02-28", cost: 1125000, phase: "completed" },
  { id: "p08", title: { en: "Stormwater Drainage, Zone 4", ar: "تصريف مياه الأمطار، المنطقة 4" }, owner: owners.water, submittedBy: engineer("03"), startDate: "2026-11-01", completionDate: "2028-10-31", cost: 5310000, phase: "design" },
  { id: "p09", title: { en: "Substation Control Room", ar: "غرفة التحكم في المحطة الفرعية" }, owner: owners.power, submittedBy: engineer("04"), startDate: "2026-03-22", completionDate: "2027-09-30", cost: 2080000, phase: "execution" },
  { id: "p10", title: { en: "Multi-storey Car Park", ar: "مواقف سيارات متعددة الطوابق" }, owner: owners.buildings, submittedBy: engineer("05"), startDate: "2027-04-01", completionDate: "2029-01-31", cost: 6240000, phase: "planning" },
];
