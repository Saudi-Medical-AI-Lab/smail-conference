import { Navigate, Route, Routes, useLocation } from "react-router";
import { Attend } from "../pages/Attend";
import { Home } from "../pages/Home";
import { News } from "../pages/News";
import { NotFound } from "../pages/NotFound";
import { Organizers } from "../pages/Organizers";
import { Papers } from "../pages/Papers";
import { Program } from "../pages/Program";
import { Registration } from "../pages/Registration";
import { Sponsors } from "../pages/Sponsors";
import { LANGS, langFromPath, pathFor, type Lang, type PageId } from "../lib/lang";
import { Layout } from "./Layout";
import { LangProvider } from "./lang-context";
import type { ReactNode } from "react";

const PAGE_ELEMENTS: Record<PageId, ReactNode> = {
  home: <Home />,
  program: <Program />,
  papers: <Papers />,
  registration: <Registration />,
  attend: <Attend />,
  organizers: <Organizers />,
  sponsors: <Sponsors />,
  news: <News />,
};

function Localized({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <LangProvider lang={lang}>
      <Layout>{children}</Layout>
    </LangProvider>
  );
}

/** Every page exists twice: English at `/program/` and Arabic at `/ar/program/`. */
export function App() {
  const lang = langFromPath(useLocation().pathname);
  return (
    <Routes>
      {LANGS.flatMap((routeLang) =>
        (Object.keys(PAGE_ELEMENTS) as PageId[]).map((page) => (
          <Route key={`${routeLang}-${page}`} path={pathFor(routeLang, page)} element={<Localized lang={routeLang}>{PAGE_ELEMENTS[page]}</Localized>} />
        )),
      )}
      <Route path="/ar" element={<Navigate to="/ar/" replace />} />
      <Route path="*" element={<Localized lang={lang}><NotFound /></Localized>} />
    </Routes>
  );
}
