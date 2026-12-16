import { createElement, use, type ReactElement } from "react";
import type { PageId } from "../lib/lang";

export type RouteId = PageId | "notFound";

const LOADERS: Record<RouteId, () => Promise<ReactElement>> = {
  home: () => import("../pages/Home").then((module) => createElement(module.Home)),
  program: () => import("../pages/Program").then((module) => createElement(module.Program)),
  papers: () => import("../pages/Papers").then((module) => createElement(module.Papers)),
  registration: () => import("../pages/Registration").then((module) => createElement(module.Registration)),
  attend: () => import("../pages/Attend").then((module) => createElement(module.Attend)),
  organizers: () => import("../pages/Organizers").then((module) => createElement(module.Organizers)),
  sponsors: () => import("../pages/Sponsors").then((module) => createElement(module.Sponsors)),
  news: () => import("../pages/News").then((module) => createElement(module.News)),
  notFound: () => import("../pages/NotFound").then((module) => createElement(module.NotFound)),
};

const loaded = new Map<RouteId, ReactElement>();
const loading = new Map<RouteId, Promise<ReactElement>>();

/** Fetches the code of one page once. Both the server build and the first client render wait for it, so the HTML is never rendered half empty. */
export function loadPage(id: RouteId): Promise<ReactElement> {
  const existing = loading.get(id);
  if (existing) return existing;
  const promise = LOADERS[id]().then((page) => {
    loaded.set(id, page);
    return page;
  });
  loading.set(id, promise);
  return promise;
}

/** A page whose code is fetched on first use. Once loaded it renders at once, so hydration finds the same markup the server wrote. */
export function PageSlot({ id }: { id: RouteId }): ReactElement {
  return loaded.get(id) ?? use(loadPage(id));
}
