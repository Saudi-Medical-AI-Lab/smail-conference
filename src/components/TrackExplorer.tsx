import { motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { useCopy } from "../app/lang-context";
import { personById } from "../content/people";
import { trackChairs } from "../content/tracks";
import { PersonCard } from "./PersonCard";

/** Seven tracks as tabs. Choosing one shows its scope and its area chairs. Every panel is in the page for search engines. */
export function TrackExplorer() {
  const { tracks } = useCopy();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (event: KeyboardEvent, index: number) => {
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tracks.items.length) % tracks.items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div role="tablist" aria-orientation="vertical" aria-label={tracks.pick} className="grid content-start">
        {tracks.items.map((track, index) => {
          const selected = index === active;
          return (
            <button
              key={track.title}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              role="tab"
              id={`track-tab-${index}`}
              aria-selected={selected}
              aria-controls={`track-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => move(event, index)}
              className={`group relative flex min-h-14 items-baseline gap-4 ps-4 border-t border-rule py-3 text-start transition-colors duration-150 last:border-b ${selected ? "text-ink" : "text-ink-2 hover:text-ink"}`}
            >
              {selected ? <motion.span layoutId="track-marker" aria-hidden="true" className="absolute inset-y-0 start-0 w-0.5 bg-red" transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }} /> : null}
              <span className={`w-6 shrink-0 text-sm tabular-nums transition-colors duration-150 ${selected ? "text-red" : "text-ink-3"}`}>{String(index + 1).padStart(2, "0")}</span>
              <span className={`text-lg ${selected ? "font-medium" : ""}`}>{track.title}</span>
            </button>
          );
        })}
      </div>

      <div>
        {tracks.items.map((track, index) => (
          <div key={track.title} role="tabpanel" id={`track-panel-${index}`} aria-labelledby={`track-tab-${index}`} hidden={index !== active} className="panel-in text-center lg:text-start">
            <p className="text-sm tabular-nums text-red"><bdi dir="ltr">{String(index + 1).padStart(2, "0")} / {String(tracks.items.length).padStart(2, "0")}</bdi></p>
            <h3 className="mt-3 text-3xl font-medium leading-tight md:text-4xl">{track.title}</h3>
            <p className="mx-auto mt-4 max-w-xl text-lg text-ink-2 lg:mx-0">{track.scope}</p>
            <h4 className="mt-8 text-sm font-medium text-ink-3">{tracks.chairs}</h4>
            <div className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {(trackChairs[index] ?? []).map((id) => (
                <PersonCard key={id} person={personById(id)} size="sm" showRole={false} />
              ))}
            </div>
            {(trackChairs[index] ?? []).length === 0 ? <p className="text-ink-2">{tracks.chairPending}</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
