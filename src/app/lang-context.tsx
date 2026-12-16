import { createContext, useContext, type ReactNode } from "react";
import { copy, type Copy } from "../content";
import type { Lang } from "../lib/lang";

const LangContext = createContext<Lang>("en");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = (): Lang => useContext(LangContext);
export const useCopy = (): Copy => copy[useLang()];
