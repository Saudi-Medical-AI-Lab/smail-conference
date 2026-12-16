import type { CSSProperties, ReactNode } from "react";
import { Reveal } from "../motion/Reveal";
import { RiseWords } from "../motion/RiseWords";

export const PAGE_WIDTH = "mx-auto w-full max-w-(--container-page) px-5 md:px-10 xl:px-16";

/** A page section with its title in a narrow column beside the content, like a margin note. */
export function Section({ id, title, children, tint = false }: { id: string; title: string; children: ReactNode; tint?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-14 border-t border-rule py-14 text-center md:py-16 md:text-start ${tint ? "bg-wash" : ""}`}>
      <div className={`${PAGE_WIDTH} grid gap-10 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-14`}>
        <Reveal as="div" className="self-start md:sticky md:top-8">
          <span aria-hidden="true" className="mx-auto mb-4 block h-0.5 w-8 bg-red md:mx-0" />
          <h2 id={`${id}-title`} className="text-xl font-medium text-ink">
            {title}
          </h2>
        </Reveal>
        <Reveal>{children}</Reveal>
      </div>
    </section>
  );
}

export function PageHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className={`${PAGE_WIDTH} pb-8 pt-12 text-center md:pb-12 md:pt-16 md:text-start`}>
      <h1 className="mx-auto max-w-[20ch] text-h1 md:mx-0 tracking-tight rtl:tracking-normal"><RiseWords text={title} /></h1>
      {lead ? <p className="rise mx-auto mt-8 max-w-3xl text-xl text-ink-2 md:mx-0 md:text-2xl" style={{ "--i": 6 } as CSSProperties}>{lead}</p> : null}
    </header>
  );
}
