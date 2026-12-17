// Writes one real HTML file per page and language into dist/, from the built client and the server entry.
// Run by `npm run build` after both Vite builds. Standard Node only.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");

const { render, urls, peopleWithoutPhoto, SITE, OG_LOCALE, imageUrl, llmsText, pageUrl, structuredData } = await import(pathToFileURL(join(root, "dist-server/entry-server.js")).href);
const template = await readFile(join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(join(dist, ".vite/manifest.json"), "utf8"));

/** The script files a page needs, so the browser fetches them while it reads the HTML instead of after the main script has run. */
function preloads(routeId) {
  const key = `src/pages/${routeId[0].toUpperCase()}${routeId.slice(1)}.tsx`;
  const entry = manifest[key];
  if (!entry) throw new Error(`${key} is not in the Vite manifest, so its code cannot be preloaded`);
  const files = new Set([entry.file]);
  const walk = (chunk) => (chunk.imports ?? []).forEach((name) => {
    if (!files.has(manifest[name].file)) { files.add(manifest[name].file); walk(manifest[name]); }
  });
  walk(entry);
  return [...files].filter((file) => !template.includes(`href="/${file}"`)).map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`);
}

const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const INDENT = "\n    ";

/** The English and Arabic address of the page that `url` belongs to. */
function languagePair(url) {
  const english = url.replace(/^\/ar(?=\/)/, "") || "/";
  return { english, arabic: english === "/" ? "/ar/" : `/ar${english}` };
}

function alternates(url) {
  const { english, arabic } = languagePair(url);
  const self = url.startsWith("/ar") ? arabic : english;
  return [
    `<link rel="canonical" href="${SITE}${self}">`,
    `<link rel="alternate" hreflang="en" href="${SITE}${english}">`,
    `<link rel="alternate" hreflang="ar" href="${SITE}${arabic}">`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}${english}">`,
  ];
}

/** Open Graph and X card tags: what a chat app or social network shows when the link is pasted. */
function share(lang, routeId, meta, siteName) {
  const tags = {
    "og:type": "website",
    "og:site_name": siteName,
    "og:title": meta.title,
    "og:description": meta.description,
    "og:url": pageUrl(lang, routeId),
    "og:locale": OG_LOCALE[lang],
    "og:locale:alternate": OG_LOCALE[lang === "en" ? "ar" : "en"],
    "og:image": imageUrl(lang),
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": siteName,
  };
  const card = { "twitter:card": "summary_large_image", "twitter:site": "@SMAILResearch", "twitter:title": meta.title, "twitter:description": meta.description, "twitter:image": imageUrl(lang) };
  return [
    ...Object.entries(tags).map(([name, value]) => `<meta property="${name}" content="${escape(value)}">`),
    ...Object.entries(card).map(([name, value]) => `<meta name="${name}" content="${escape(value)}">`),
  ];
}

/** JSON-LD for search engines and AI assistants. "<" is escaped so the data can never close the script tag. */
function jsonLd(lang, routeId) {
  const graph = { "@context": "https://schema.org", "@graph": structuredData(lang, routeId) };
  return `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`;
}

function headTags(url, rendered) {
  const { lang, page: routeId, meta, siteName } = rendered;
  if (!routeId) return ['<meta name="robots" content="noindex">'];
  return [...alternates(url), ...share(lang, routeId, meta, siteName), jsonLd(lang, routeId)];
}

async function page(url) {
  const rendered = await render(url);
  const { html, lang, dir, meta, page: routeId } = rendered;
  return template
    .replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="${dir}">`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace('<meta name="description" content="" />', `<meta name="description" content="${escape(meta.description)}" />`)
    .replace("<!--head-->", [...headTags(url, rendered), ...preloads(routeId ?? "notFound")].join(INDENT))
    .replace("<!--app-->", html);
}

for (const url of urls) {
  const folder = join(dist, url);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, "index.html"), await page(url));
}
await writeFile(join(dist, "404.html"), await page("/page-not-found/"));
await rm(join(dist, ".vite"), { recursive: true });

const sitemapEntry = (url) => {
  const { english, arabic } = languagePair(url);
  const links = [["en", english], ["ar", arabic], ["x-default", english]]
    .map(([lang, path]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE}${path}"/>\n`)
    .join("");
  return `  <url>\n    <loc>${SITE}${url}</loc>\n${links}  </url>\n`;
};
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.map(sitemapEntry).join("")}</urlset>\n`,
);

await writeFile(join(dist, "llms.txt"), llmsText());

// security.txt (RFC 9116) must carry an expiry date. Writing it at build time keeps it from going stale.
// It sits at the root, the place the RFC allows besides /.well-known/, because the Pages upload leaves out hidden folders.
const expires = new Date();
expires.setUTCFullYear(expires.getUTCFullYear() + 1);
await writeFile(
  join(dist, "security.txt"),
  `Contact: mailto:admin@smail.org.sa\nExpires: ${expires.toISOString()}\nPreferred-Languages: en, ar\nPolicy: https://github.com/Saudi-Medical-AI-Lab/smail-conference/security/policy\nCanonical: ${SITE}/security.txt\n`,
);

console.log(`prerendered ${urls.length} pages, 404.html, sitemap.xml, llms.txt and security.txt`);
if (peopleWithoutPhoto.length > 0) {
  console.log(`photos still missing for ${peopleWithoutPhoto.length} people: ${peopleWithoutPhoto.map((p) => p.name).join(", ")}`);
}
