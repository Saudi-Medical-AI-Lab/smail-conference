import type { ComponentProps } from "react";
import { Arrow } from "./Button";
import { PageLink } from "./PageLink";

const CARD =
  "group flex min-h-16 items-center justify-between gap-4 rounded-[2px] border border-rule px-6 py-4 font-medium transition-colors duration-200 hover:border-ink hover:text-red-deep";

/** A whole-card link with an arrow that moves on hover. Pass `page` for a page of the site or `href` for another site. */
export function LinkCard(props: { title: string } & ({ page: ComponentProps<typeof PageLink>["page"]; href?: never } | { href: string; page?: never })) {
  const content = (
    <>
      {props.title}
      <Arrow />
    </>
  );
  if (props.href !== undefined) {
    return (
      <a href={props.href} target="_blank" rel="noopener noreferrer" className={CARD}>
        {content}
      </a>
    );
  }
  return (
    <PageLink page={props.page} className={CARD}>
      {content}
    </PageLink>
  );
}
