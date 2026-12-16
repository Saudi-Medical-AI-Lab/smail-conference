// Entry point for every page. The page name comes from <body data-page="...">.

import { applyLanguage, currentLanguage, registerStrings, toggleLanguage } from "./i18n.js";
import { renderDates } from "./dates.js";
import { initNav } from "./nav.js";
import common from "./strings/common.js";

registerStrings(common);

const page = document.body.dataset.page;
if (page) {
  const module = await import(`./strings/${page}.js`);
  registerStrings(module.default);
}

document.getElementById("lang-toggle")?.addEventListener("click", toggleLanguage);
document.addEventListener("languagechange", () => renderDates().catch((error) => console.error(error)));

initNav();
applyLanguage(currentLanguage());
