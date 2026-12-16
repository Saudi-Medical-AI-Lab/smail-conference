// Writes one real HTML file per page and language into dist/, from the built client and the server entry.
// Run by `npm run build` after both Vite builds. Standard Node only.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE = "https://conference.smail.org.sa";

const { render, urls, peopleWithoutPhoto } = await import(pathToFileURL(join(root, "dist-server/entry-server.js")).href);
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

function alternates(url) {
  const english = url.replace(/^\/ar(?=\/)/, "") || "/";
  const arabic = english === "/" ? "/ar/" : `/ar${english}`;
  const self = url.startsWith("/ar") ? arabic : english;
  return [
    `<link rel="canonical" href="${SITE}${self}">`,
    `<link rel="alternate" hreflang="en" href="${SITE}${english}">`,
    `<link rel="alternate" hreflang="ar" href="${SITE}${arabic}">`,
  ].join("\n    ");
}

async function page(url, withAlternates = true) {
  const { html, lang, dir, meta, page: routeId } = await render(url);
  return template
    .replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="${dir}">`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace('<meta name="description" content="" />', `<meta name="description" content="${escape(meta.description)}" />`)
    .replace("<!--head-->", [...(withAlternates ? [alternates(url)] : []), ...preloads(routeId ?? "notFound")].join("\n    "))
    .replace("<!--app-->", html);
}

for (const url of urls) {
  const folder = join(dist, url);
  await mkdir(folder, { recursive: true });
  await writeFile(join(folder, "index.html"), await page(url));
}
await writeFile(join(dist, "404.html"), await page("/page-not-found/", false));
await rm(join(dist, ".vite"), { recursive: true });

const entries = urls.map((url) => `  <url>\n    <loc>${SITE}${url}</loc>\n  </url>\n`).join("");
await writeFile(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}</urlset>\n`);

console.log(`prerendered ${urls.length} pages and 404.html`);
if (peopleWithoutPhoto.length > 0) {
  console.log(`photos still missing for ${peopleWithoutPhoto.length} people: ${peopleWithoutPhoto.map((p) => p.name).join(", ")}`);
}
