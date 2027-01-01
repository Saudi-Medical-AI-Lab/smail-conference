import { useCopy, useLang } from "../app/lang-context";
import type { Person } from "../content/people";

function initials(name: string): string {
  return name
    .replace(/^(Dr|Prof)\.\s*/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** Photo (or initials when no photo was supplied), name, role and affiliation. */
export function PersonCard({ person, size = "md", showRole = true, track, eager = false }: { person: Person; size?: "sm" | "md" | "card"; showRole?: boolean; track?: string; eager?: boolean }) {
  const lang = useLang();
  const { roles } = useCopy().common;
  const frame = size === "sm" ? "size-20 md:size-24" : size === "card" ? "size-36" : "aspect-square w-full";
  return (
    <figure className={size === "sm" ? "flex items-start gap-5 border-t border-rule py-5 text-start" : size === "card" ? "flex flex-col items-center gap-4 text-center sm:items-start sm:text-start" : "flex flex-col gap-4"}>
      {person.photo ? (
        <img src={person.photo} alt="" width={480} height={480} loading={eager ? "eager" : "lazy"} decoding="async" className={`${frame} shrink-0 rounded-[2px] bg-wash object-cover`} />
      ) : (
        <div role="img" aria-label={person.name} className={`${frame} flex shrink-0 items-center justify-center rounded-[2px] bg-wash text-xl font-medium text-red-deep`}>
          {initials(person.name)}
        </div>
      )}
      <figcaption className="min-w-0">
        <span className="block font-medium text-ink">{person.name}</span>
        {showRole ? <span className="block text-sm text-red-deep">{person.roles.map((role) => roles[role]).join(lang === "ar" ? "، " : ", ")}</span> : null}
        <span className="mt-1 block text-sm leading-snug text-ink-2">{person.affiliation[lang]}</span>
        {track ? <span className="mt-3 block text-sm leading-snug sm:border-s-2 sm:border-red sm:ps-3">{track}</span> : null}
      </figcaption>
    </figure>
  );
}
