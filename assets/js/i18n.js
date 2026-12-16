// Language engine. Text lives in assets/js/strings/*.js, one file per page plus common.js.
// Every element with data-i18n gets its key's text. The English text in the HTML is the fallback.

const STORAGE_KEY = "smail_lang";
const LANGUAGES = ["en", "ar"];
const strings = { en: {}, ar: {} };

export function registerStrings(dictionary) {
  for (const lang of LANGUAGES) {
    Object.assign(strings[lang], dictionary[lang]);
  }
}

export function currentLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return LANGUAGES.includes(saved) ? saved : "en";
}

export function translate(key, lang = currentLanguage()) {
  return strings[lang][key];
}

function applyAttribute(root, attribute, target, lang) {
  root.querySelectorAll(`[${attribute}]`).forEach((element) => {
    const text = strings[lang][element.getAttribute(attribute)];
    if (text !== undefined) element.setAttribute(target, text);
  });
}

export function applyLanguage(lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const text = strings[lang][element.dataset.i18n];
    if (text !== undefined) element.innerHTML = text;
  });
  applyAttribute(document, "data-i18n-aria-label", "aria-label", lang);
  applyAttribute(document, "data-i18n-content", "content", lang);

  const title = strings[lang].meta_title;
  if (title !== undefined) document.title = title;

  const other = lang === "ar" ? "en" : "ar";
  const toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.lang = other;

  localStorage.setItem(STORAGE_KEY, lang);
  document.dispatchEvent(new CustomEvent("languagechange", { detail: lang }));
}

export function toggleLanguage() {
  applyLanguage(currentLanguage() === "en" ? "ar" : "en");
}
