import { copy } from "../content";
import { EMAIL, LINKEDIN_URL, MAIN_SITE_URL, X_URL } from "../content/links";
import { formatDate, isoDate, type DateKey } from "./dates";
import { LANGS, PAGES, pathFor, type Lang, type PageId } from "./lang";

export const SITE = "https://conference.smail.org.sa";
export const OG_LOCALE: Record<Lang, string> = { en: "en_US", ar: "ar_SA" };

type Json = Record<string, unknown>;

const ids = { organization: `${SITE}/#organization`, website: `${SITE}/#website`, event: `${SITE}/#event` };

export const pageUrl = (lang: Lang, page: PageId): string => `${SITE}${pathFor(lang, page)}`;
export const imageUrl = (lang: Lang): string => `${SITE}/images/og-${lang}.png`;

/** A string from the content files as plain text: links and bold lose their markup, date tokens become dates. */
export function plainText(text: string, lang: Lang): string {
  return text
    .replace(/\{date:(\w+)\}/g, (_, key: DateKey) => formatDate(key, lang))
    .replace(/<[^>]+>/g, "");
}

function organization(lang: Lang): Json {
  const { orgName } = copy[lang].common;
  return {
    "@type": "Organization",
    "@id": ids.organization,
    name: orgName,
    alternateName: "SMAIL",
    url: MAIN_SITE_URL,
    logo: `${SITE}/icon-512.png`,
    sameAs: [X_URL, LINKEDIN_URL],
    contactPoint: { "@type": "ContactPoint", email: EMAIL, contactType: "general inquiries" },
  };
}

function website(lang: Lang): Json {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: SITE,
    name: copy[lang].common.siteName,
    inLanguage: LANGS,
    publisher: { "@id": ids.organization },
  };
}

function conferenceEvent(lang: Lang): Json {
  const { common, home } = copy[lang];
  return {
    "@type": "Event",
    "@id": ids.event,
    name: common.siteName,
    description: home.meta.description,
    startDate: isoDate("conference"),
    endDate: isoDate("conference"),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: `${common.location.city}, ${common.location.country}`,
      address: { "@type": "PostalAddress", addressLocality: common.location.city, addressCountry: "SA" },
    },
    image: imageUrl(lang),
    url: pageUrl(lang, "home"),
    inLanguage: LANGS,
    organizer: { "@id": ids.organization },
  };
}

function breadcrumbs(lang: Lang, page: PageId): Json {
  const { common } = copy[lang];
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: common.siteName, item: pageUrl(lang, "home") },
      { "@type": "ListItem", position: 2, name: common.nav[page as keyof typeof common.nav], item: pageUrl(lang, page) },
    ],
  };
}

function faqPage(lang: Lang): Json {
  return {
    "@type": "FAQPage",
    mainEntity: copy[lang].attend.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.answer, lang) },
    })),
  };
}

/** The schema.org blocks for one page, written into the page head as JSON-LD. */
export function structuredData(lang: Lang, page: PageId): Json[] {
  const { meta } = copy[lang][page];
  const webPage: Json = {
    "@type": "WebPage",
    "@id": `${pageUrl(lang, page)}#webpage`,
    url: pageUrl(lang, page),
    name: meta.title,
    description: meta.description,
    inLanguage: lang,
    isPartOf: { "@id": ids.website },
    primaryImageOfPage: imageUrl(lang),
  };
  if (page === "home") return [organization(lang), website(lang), conferenceEvent(lang), webPage];
  const blocks = [webPage, breadcrumbs(lang, page)];
  return page === "attend" ? [...blocks, faqPage(lang)] : blocks;
}

/** llms.txt: a short plain-text guide for AI assistants, built from the same content as the pages. */
export function llmsText(): string {
  const en = copy.en;
  const lines = [
    `# ${en.common.siteName}`,
    "",
    `> ${en.home.hero.lead} One day, proposed for ${formatDate("conference", "en")} (${en.common.proposed.toLowerCase()}). Organized by the ${en.common.orgName} (SMAIL) under the supervision of ${en.common.supervision.name}.`,
    "",
  ];
  for (const lang of LANGS) {
    lines.push(lang === "en" ? "## English pages" : "## Arabic pages", "");
    for (const page of PAGES) {
      const { common } = copy[lang];
      const title = page === "home" ? common.siteName : common.nav[page];
      lines.push(`- [${title}](${pageUrl(lang, page)}): ${copy[lang][page].meta.description}`);
    }
    lines.push("");
  }
  lines.push("## Contact", "", `- Email: ${EMAIL}`, `- X: ${X_URL}`, `- LinkedIn: ${LINKEDIN_URL}`, "");
  return lines.join("\n");
}

