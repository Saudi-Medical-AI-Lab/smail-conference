import { Navigate, Route, Routes, useLocation } from "react-router";
import { LANGS, PAGES, langFromPath, pathFor, type Lang } from "../lib/lang";
import { Layout } from "./Layout";
import { LangProvider } from "./lang-context";
import { PageSlot } from "./pages";
import type { ReactNode } from "react";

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
        PAGES.map((page) => (
          <Route key={`${routeLang}-${page}`} path={pathFor(routeLang, page)} element={<Localized lang={routeLang}><PageSlot id={page} /></Localized>} />
        )),
      )}
      <Route path="/ar" element={<Navigate to="/ar/" replace />} />
      <Route path="*" element={<Localized lang={lang}><PageSlot id="notFound" /></Localized>} />
    </Routes>
  );
}
