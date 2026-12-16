import type { ComponentProps, ReactNode } from "react";
import { useCopy } from "../app/lang-context";
import { LINKEDIN_URL, X_URL } from "../content/links";
import { Icon } from "./Icon";
import { PageLink } from "./PageLink";

const BASE =
  "inline-flex min-h-12 w-full items-center justify-center rounded-[2px] border px-6 sm:min-h-11 sm:w-auto font-medium transition-colors duration-150 active:translate-y-px";
const VARIANTS = {
  primary: "border-ink bg-ink text-paper hover:border-red-deep hover:bg-red-deep",
  secondary: "border-ink text-ink hover:bg-ink hover:text-paper",
} as const;

type Variant = keyof typeof VARIANTS;

export function ButtonLink({ page, hash, variant = "primary", children }: { page: ComponentProps<typeof PageLink>["page"]; hash?: string; variant?: Variant; children: ReactNode }) {
  return (
    <PageLink page={page} hash={hash} className={`${BASE} ${VARIANTS[variant]}`}>
      {children}
    </PageLink>
  );
}

export function ButtonMail({ address, variant = "secondary" }: { address: string; variant?: Variant }) {
  return (
    <a href={`mailto:${address}`} className={`${BASE} gap-2 ${VARIANTS[variant]}`}>
      <Icon name="mail" className="size-4" />
      {address}
    </a>
  );
}

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" className="transition-transform duration-150 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** The quiet third kind of button: text and an arrow. */
export function LinkArrow({ page, hash, children }: { page: ComponentProps<typeof PageLink>["page"]; hash?: string; children: ReactNode }) {
  return (
    <PageLink page={page} hash={hash} className="group inline-flex min-h-11 items-center gap-2 font-medium transition-colors duration-150 hover:text-red-deep">
      {children}
      <Arrow />
    </PageLink>
  );
}

/** The conference's X and LinkedIn pages as two outline buttons with their marks. */
export function SocialButtons() {
  const { footer } = useCopy().common;
  const links = [
    { name: "x", label: footer.x, href: X_URL },
    { name: "linkedin", label: footer.linkedin, href: LINKEDIN_URL },
  ] as const;
  return (
    <>
      {links.map((link) => (
        <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className={`${BASE} gap-2 ${VARIANTS.secondary}`}>
          <Icon name={link.name} className="size-4" />
          {link.label}
        </a>
      ))}
    </>
  );
}
