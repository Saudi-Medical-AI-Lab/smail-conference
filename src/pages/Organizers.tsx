import { useState } from "react";
import { useCopy } from "../app/lang-context";
import { ButtonMail } from "../components/Button";
import { Note, Prose, Row, Rows } from "../components/content";
import { PersonCard } from "../components/PersonCard";
import { Rich } from "../components/Rich";
import { PAGE_WIDTH, PageHead, Section } from "../components/Section";
import { Supervision } from "../components/Supervision";
import { people, personById, type Role } from "../content/people";
import { trackChairs } from "../content/tracks";

type Filter = "all" | Role;

const FILTERS: Filter[] = ["all", "generalChair", "programChair", "areaChair", "advisor"];

const BUTTON = "inline-flex min-h-11 items-center justify-center rounded-[2px] border px-5 font-medium transition-colors duration-150 active:translate-y-px";

export function Organizers() {
  const { organizers, tracks } = useCopy();
  const { committee, areaChairs, about, contact } = organizers;
  const [filter, setFilter] = useState<Filter>("all");

  const filterLabels: Record<Filter, string> = {
    all: committee.filterAll,
    generalChair: committee.generalChair,
    programChair: committee.programChair,
    areaChair: committee.areaChair,
    advisor: committee.advisor,
  };

  return (
    <>
      <PageHead title={organizers.meta.title} lead={organizers.lead} />
      <div className={`${PAGE_WIDTH} pb-12`}>
        <Supervision />
      </div>

      <Section id="committee" title={committee.title}>
        <div className="grid gap-8">
          <div role="group" aria-label={committee.filterLabel} className="flex flex-wrap gap-2">
            {FILTERS.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`${BUTTON} ${filter === key ? "border-ink bg-ink text-paper" : "border-rule-strong text-ink hover:border-ink"}`}
              >
                {filterLabels[key]}
              </button>
            ))}
          </div>
          <ul className="grid gap-x-10 md:grid-cols-2 xl:grid-cols-3">
            {people.map((person, index) => (
              <li key={`${person.id}-${filter}`} className="panel-in" style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }} hidden={filter !== "all" && !person.roles.includes(filter)}>
                <PersonCard person={person} size="sm" />
              </li>
            ))}
          </ul>
          <Note>{committee.reviewersNote}</Note>
        </div>
      </Section>

      <Section id="area-chairs" title={areaChairs.title}>
        <div className="grid gap-8">
          <Prose>
            <p>{areaChairs.intro}</p>
          </Prose>
          <Rows>
            {tracks.items.map((track, index) => {
              const ids = trackChairs[index] ?? [];
              return (
                <Row key={track.title} term={track.title}>
                  {ids.length === 0 ? tracks.chairPending : ids.map((id) => personById(id).name).join(" · ")}
                </Row>
              );
            })}
          </Rows>
        </div>
      </Section>

      <Section id="about" title={about.title}>
        <div className="grid gap-6">
          <Prose>
            <p>{about.smail}</p>
            <p>{about.sdaia}</p>
          </Prose>
          <p className="flex flex-wrap gap-x-8 gap-y-3 font-medium">
            <Rich text={about.smailLink} />
            <Rich text={about.sdaiaLink} />
          </p>
        </div>
      </Section>

      <Section id="contact" title={contact.title}>
        <div className="grid max-w-2xl gap-5">
          <p className="text-xl">{contact.text}</p>
          <p>
            <ButtonMail address="admin@smail.org.sa" />
          </p>
        </div>
      </Section>
    </>
  );
}
