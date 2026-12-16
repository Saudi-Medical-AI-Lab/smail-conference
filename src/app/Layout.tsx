import { Suspense, useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router";
import { motion, useScroll, useSpring } from "motion/react";
import { direction } from "../lib/lang";
import { pageFromPath } from "../lib/lang";
import { pageMeta } from "../lib/meta";
import { prefersReducedMotion, visit } from "../motion/tokens";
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
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: first.current || prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    else if (!first.current) window.scrollTo(0, 0);
    first.current = false;
  }, [lang, pathname, hash]);
}

export function Layout({ children }: { children: ReactNode }) {
  const { common } = useCopy();
  const { pathname } = useLocation();
  useDocumentState();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  useEffect(() => {
    visit.firstPage = false;
  }, []);

  return (
    <>
      <a href="#main" className="absolute -top-16 start-4 z-10 bg-ink px-4 py-2 text-paper focus:top-4">
        {common.skip}
      </a>
      <motion.div aria-hidden="true" style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-20 h-0.5 origin-left bg-red motion-reduce:hidden rtl:origin-right" />
      <Header />
      <motion.main
        id="main"
        key={pathname}
        initial={visit.firstPage || prefersReducedMotion() ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      >
        <Suspense fallback={<div className="min-h-[70vh]" />}>{children}</Suspense>
      </motion.main>
      <Footer />
    </>
  );
}
