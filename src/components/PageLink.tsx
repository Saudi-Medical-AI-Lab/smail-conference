import type { ComponentProps } from "react";
import { Link } from "react-router";
import { useLang } from "../app/lang-context";
import { pathFor, type PageId } from "../lib/lang";

type PageLinkProps = Omit<ComponentProps<typeof Link>, "to"> & { page: PageId; hash?: string };

/** A link to a page of the site in the current language. */
export function PageLink({ page, hash, ...rest }: PageLinkProps) {
  return <Link to={pathFor(useLang(), page, hash)} {...rest} />;
}
