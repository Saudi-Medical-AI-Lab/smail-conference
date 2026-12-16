import { useCopy } from "../app/lang-context";

/** "Under the supervision of" with the SDAIA logo. */
export function Supervision({ className = "", lazy = false }: { className?: string; lazy?: boolean }) {
  const { supervision } = useCopy().common;
  return (
    <p className={`flex flex-wrap items-center justify-center gap-x-4 md:justify-start gap-y-2 text-ink-2 ${className}`}>
      <span>{supervision.lead}</span>
      <img src="/images/sdaia-wordmark.svg" alt={supervision.logoAlt} width={173} height={60} decoding="async" {...(lazy ? { loading: "lazy" } : { fetchPriority: "high" })} className="h-11 w-auto" />
    </p>
  );
}
