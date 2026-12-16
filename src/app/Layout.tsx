import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { direction } from "../lib/lang";
import { pageFromPath } from "../lib/lang";
import { pageMeta } from "../lib/meta";
import { prefersReducedMotion } from "../motion/tokens";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { useCopy, useLang } from "./lang-context";

/** Keeps the document title, language and direction in step with the route, and scrolls to the top or to the anchor. */
function useDocumentState() {
  const lang = useLang();
  const { pathname, hash } = useLocation();
  const first = useRef(true);

  useEffect(() => {
    const page = pageFromPath(pathname) ?? "home";
    document.documentElement.lang = lang;
    document.documentElement.dir = direction(lang);
    document.title = pageMeta(lang, page).title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", pageMeta(lang, page).description);
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    else if (!first.current) window.scrollTo(0, 0);
    first.current = false;
  }, [lang, pathname, hash]);
}

/** False until the first page is on screen, so the first load shows at once and only later navigations fade. */
let hasNavigated = false;

export function Layout({ children }: { children: ReactNode }) {
  const { common } = useCopy();
  const { pathname } = useLocation();
  useDocumentState();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <>
      <a href="#main" className="absolute -top-16 start-4 z-10 bg-ink px-4 py-2 text-paper focus:top-4">
        {common.skip}
      </a>
      {reduce ? null : <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-20 h-0.5 origin-left bg-red rtl:origin-right" />}
      <Header />
      <motion.main
        id="main"
        key={pathname}
        initial={!hasNavigated || prefersReducedMotion() ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.main>
      <Footer />
    </>
  );
}
