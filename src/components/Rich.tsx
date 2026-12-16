import type { ReactNode } from "react";
import { useLang } from "../app/lang-context";
import { formatDate, isoDate, type DateKey } from "../lib/dates";
import { PAGES, type PageId } from "../lib/lang";
import { PageLink } from "./PageLink";

const TOKEN = /(<a href="[^"]+">.*?<\/a>|<strong>.*?<\/strong>|\{date:\w+\})/g;
const DATE_TOKEN = /^\{date:(conference|submission|notification|finalPapers)\}$/;
const LINK = /^<a href="([^"]+)">(.*)<\/a>$/;
const LINK_CLASS = "underline decoration-rule-strong underline-offset-4 transition-colors duration-150 hover:text-red-deep hover:decoration-current";

function isPage(value: string): value is PageId {
  return (PAGES as readonly string[]).includes(value);
}

/**
 * Renders a string that holds a few links or bold words. Only `<a href>` and `<strong>` are understood.
 * `{date:conference}` becomes the date from content/dates.json in the page language (keys: conference, submission, notification, finalPapers).
 * Internal links are written `page:papers` or `page:papers#ethics` and follow the current language.
 */
export function Rich({ text }: { text: string }): ReactNode {
  const lang = useLang();
  return text.split(TOKEN).map((part, index) => {
    const date = DATE_TOKEN.exec(part);
    if (date) {
      const key = date[1] as DateKey;
      return <time key={index} dateTime={isoDate(key)}>{formatDate(key, lang)}</time>;
    }
    const link = LINK.exec(part);
    if (link) {
      const [, href = "", label = ""] = link;
      if (href.startsWith("page:")) {
        const [page = "", hash] = href.slice(5).split("#");
        if (!isPage(page)) throw new Error(`Rich: unknown page in link ${href}`);
        return (
          <PageLink key={index} page={page} hash={hash} className={LINK_CLASS}>
            {label}
          </PageLink>
        );
      }
      const external = href.startsWith("http");
      return (
        <a key={index} href={href} className={LINK_CLASS} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {label}
        </a>
      );
    }
    if (part.startsWith("<strong>")) return <strong key={index} className="font-medium">{part.slice(8, -9)}</strong>;
    return part;
  });
}
