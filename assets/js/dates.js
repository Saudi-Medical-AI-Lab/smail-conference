// Dates live in content/dates.json and nowhere else. Elements with data-date="key" show that date in the
// page language. The English date in the HTML is the fallback, and make check keeps it equal to the file.

import { currentLanguage, translate } from "./i18n.js";

const LOCALES = { en: "en-GB", ar: "ar-SA-u-ca-gregory" };
const FORMAT = { day: "numeric", month: "long", year: "numeric" };
let loaded = null;

function load() {
  if (!loaded) {
    loaded = fetch("/content/dates.json").then((response) => {
      if (!response.ok) throw new Error(`dates.json returned ${response.status}`);
      return response.json();
    });
  }
  return loaded;
}

function parseDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12));
}

function formatDate(value, lang) {
  return new Intl.DateTimeFormat(LOCALES[lang], { ...FORMAT, timeZone: "UTC" }).format(parseDate(value));
}

function conferenceStart(dates) {
  const { date, time, offset } = dates.conference;
  return new Date(`${date}T${time}:00${offset}`);
}

function daysToGo(dates) {
  return Math.ceil((conferenceStart(dates) - Date.now()) / 86_400_000);
}

export async function renderDates() {
  const lang = currentLanguage();
  const dates = await load();
  document.querySelectorAll("[data-date]").forEach((element) => {
    const entry = dates[element.dataset.date];
    if (!entry) throw new Error(`No date named ${element.dataset.date} in dates.json`);
    element.textContent = formatDate(entry.date, lang);
    element.setAttribute("datetime", entry.date);
  });
  document.querySelectorAll("[data-countdown]").forEach((element) => {
    const days = daysToGo(dates);
    const template = translate(days === 1 ? "countdown_one" : "countdown_other", lang);
    element.textContent = days > 0 && template ? template.replace("{n}", String(days)) : "";
  });
}
