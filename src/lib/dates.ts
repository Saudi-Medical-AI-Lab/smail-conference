import dates from "../content/dates.json";
import type { Lang } from "./lang";

export type DateKey = "conference" | "submission" | "notification" | "finalPapers";

const LOCALES: Record<Lang, string> = { en: "en-GB", ar: "ar-SA-u-ca-gregory" };

export const datesStatus: string = dates.status;

export function isoDate(key: DateKey): string {
  return dates[key].date;
}

function asUtcNoon(iso: string): Date {
  const [year = 0, month = 1, day = 1] = iso.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

export function formatDate(key: DateKey, lang: Lang): string {
  return new Intl.DateTimeFormat(LOCALES[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(asUtcNoon(isoDate(key)));
}

export function monthName(key: DateKey, lang: Lang): string {
  return new Intl.DateTimeFormat(LOCALES[lang], { month: "long", timeZone: "UTC" }).format(asUtcNoon(isoDate(key)));
}

export function dayNumber(key: DateKey): number {
  return asUtcNoon(isoDate(key)).getUTCDate();
}

export function conferenceStart(): Date {
  const { date, time, offset } = dates.conference;
  return new Date(`${date}T${time}:00${offset}`);
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/** Time from `now` to the conference start, or null once it has started. */
export function timeToConference(now: number = Date.now()): TimeLeft | null {
  const total = Math.floor((conferenceStart().getTime() - now) / 1000);
  if (total <= 0) return null;
  return { days: Math.floor(total / 86_400), hours: Math.floor(total / 3600) % 24, minutes: Math.floor(total / 60) % 60, seconds: total % 60 };
}
