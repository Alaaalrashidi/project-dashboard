import type { Localized } from "./i18n";

export const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;
export type Weekday = (typeof weekdays)[number];

export type HijriDate = {
  weekday: Weekday;
  day: number;
  month: Localized;
  year: number;
};

type AladhanDate = {
  hijri: { day: string; year: string; month: { en: string; ar: string } };
  gregorian: { date: string; weekday: { en: string } };
};

/** Turns "Ramaḍān" into "Ramadan". */
function plainEnglish(name: string) {
  return name.normalize("NFD").replace(/[\u0300-\u036fʿʾ]/g, "");
}

/** Turns "رَجَب" into "رجب". */
function plainArabic(name: string) {
  return name.replace(/[\u064b-\u0652]/g, "");
}

async function callAladhan(apiDate: string) {
  const ask = () =>
    fetch(
      `https://api.aladhan.com/v1/timingsByCity/${apiDate}?city=Kuwait&country=Kuwait&method=9`,
      // The answer for a date does not change, so ask only once and keep it.
      { cache: "force-cache", signal: AbortSignal.timeout(8000) },
    );

  const response = await ask();
  if (response.status !== 429) return response;
  // 429 means too many requests this second (the limit is 12), so wait and try once more.
  await new Promise((resolve) => setTimeout(resolve, 1100));
  return ask();
}

/** Asks the Aladhan API for the weekday and Hijri date in Kuwait. Takes a date like 2026-12-27. */
export async function fetchHijriDate(isoDate: string): Promise<HijriDate> {
  const apiDate = isoDate.split("-").reverse().join("-");
  const response = await callAladhan(apiDate);
  if (!response.ok) throw new Error(`Aladhan API answered ${response.status}`);

  const { hijri, gregorian } = (await response.json()).data.date as AladhanDate;
  const weekday = weekdays.find((name) => name === gregorian.weekday.en);
  // The API quietly moves dates it dislikes to another day, so check it answered for ours.
  if (gregorian.date !== apiDate || !weekday) throw new Error("Aladhan API answered for another date");

  return {
    weekday,
    day: Number(hijri.day),
    month: { en: plainEnglish(hijri.month.en), ar: plainArabic(hijri.month.ar) },
    year: Number(hijri.year),
  };
}
