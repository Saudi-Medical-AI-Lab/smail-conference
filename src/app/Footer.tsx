import { Icon } from "../components/Icon";
import { EMAIL, LINKEDIN_URL, MAIN_SITE_URL, X_URL } from "../content/links";
import { PageLink } from "../components/PageLink";
import { PAGE_WIDTH } from "../components/Section";
import { Supervision } from "../components/Supervision";
import { useCopy } from "./lang-context";

const LINK = "inline-flex min-h-10 md:min-h-8 items-center transition-colors duration-150 hover:text-red-deep";

export function Footer() {
  const { common } = useCopy();
  const { footer } = common;
  return (
    <footer className="mt-12 border-t border-ink py-14 text-center text-[0.9375rem] text-ink-2 md:py-12 md:text-start">
      <div className={PAGE_WIDTH}>
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="grid content-start justify-items-center gap-5 md:justify-items-start">
            <img src="/images/smail-logo.svg" alt={common.logoAlt} width={132} height={45} loading="lazy" decoding="async" className="h-[45px] w-[132px]" />
            <p className="max-w-sm">{footer.tagline}</p>
            <Supervision lazy className="text-[0.9375rem]" />
          </div>
          <div>
            <h2 className="mb-3 font-medium text-ink">{footer.conference}</h2>
            <ul>
              <li><PageLink page="program" className={LINK}>{common.nav.program}</PageLink></li>
              <li><PageLink page="papers" className={LINK}>{common.nav.papers}</PageLink></li>
              <li><PageLink page="organizers" className={LINK}>{common.nav.organizers}</PageLink></li>
              <li><PageLink page="sponsors" className={LINK}>{common.nav.sponsors}</PageLink></li>
              <li><PageLink page="news" className={LINK}>{common.nav.news}</PageLink></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-medium text-ink">{footer.attend}</h2>
            <ul>
              <li><PageLink page="registration" className={LINK}>{common.nav.registration}</PageLink></li>
              <li><PageLink page="attend" hash="venue" className={LINK}>{footer.venue}</PageLink></li>
              <li><PageLink page="registration" hash="scholarships" className={LINK}>{footer.scholarships}</PageLink></li>
              <li><PageLink page="attend" hash="faq" className={LINK}>{footer.faq}</PageLink></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-medium text-ink">{footer.contact}</h2>
            <ul>
              <li><a className={LINK} href={`mailto:${EMAIL}`}><Icon name="mail" className="me-2 size-4" />{EMAIL}</a></li>
              <li><a className={LINK} href={X_URL} target="_blank" rel="noopener noreferrer"><Icon name="x" className="me-2 size-4" />{footer.x}</a></li>
              <li><a className={LINK} href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" className="me-2 size-4" />{footer.linkedin}</a></li>
              <li><a className={LINK} href={MAIN_SITE_URL} target="_blank" rel="noopener noreferrer">{footer.mainSite}</a></li>
            </ul>
          </div>
        </div>
        <p className="mt-12 text-ink-3">{footer.copyright}</p>
      </div>
    </footer>
  );
}
