import type { ReactNode } from "react";
import { useCopy } from "../app/lang-context";
import { ButtonMail } from "../components/Button";
import { Note, Prose } from "../components/content";
import { PageNav } from "../components/PageNav";
import { PersonCard } from "../components/PersonCard";
import { Rich } from "../components/Rich";
import { PAGE_WIDTH, PageHead, Section } from "../components/Section";
import { Supervision } from "../components/Supervision";
import { EMAIL } from "../content/links";
import { people, type Role } from "../content/people";
import { trackChairs } from "../content/tracks";
import { Reveal } from "../motion/Reveal";

const withRole = (...roles: Role[]) => people.filter((person) => person.roles.some((role) => roles.includes(role)));

function PeopleGrid({ children }: { children: ReactNode }) {
  return (
    <Reveal each as="ul" className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {children}
    </Reveal>
  );
}

export function Organizers() {
  const { organizers, tracks } = useCopy();
  const { committee, areaChairs, about, contact } = organizers;

  const trackOf = (personId: string): string | undefined => {
    const index = trackChairs.findIndex((ids) => ids.includes(personId));
    return index === -1 ? undefined : tracks.items[index]?.title;
  };

  return (
    <>
      <PageHead title={organizers.meta.title} lead={organizers.lead} />
      <div className={`${PAGE_WIDTH} pb-12`}>
        <Supervision />
      </div>

      <PageNav
        items={[
          { id: "committee", label: committee.title },
          { id: "area-chairs", label: areaChairs.title },
          { id: "advisory", label: committee.advisor },
          { id: "about", label: about.title },
        ]}
      />

      <Section id="committee" title={committee.title}>
        <PeopleGrid>
          {withRole("generalChair", "programChair").map((person) => (
            <li key={person.id}>
              <PersonCard person={person} size="card" eager />
            </li>
          ))}
        </PeopleGrid>
      </Section>

      <Section id="area-chairs" title={areaChairs.title}>
        <div className="grid gap-10">
          <Prose>
            <p>{areaChairs.intro}</p>
          </Prose>
          <PeopleGrid>
            {withRole("areaChair").map((person) => (
              <li key={person.id}>
                <PersonCard person={person} size="card" showRole={false} track={trackOf(person.id)} />
              </li>
            ))}
          </PeopleGrid>
        </div>
      </Section>

      <Section id="advisory" title={committee.advisor}>
        <div className="grid gap-10">
          <PeopleGrid>
            {withRole("advisor").map((person) => (
              <li key={person.id}>
                <PersonCard person={person} size="card" showRole={false} />
              </li>
            ))}
          </PeopleGrid>
          <Note>{committee.reviewersNote}</Note>
        </div>
      </Section>

      <Section id="about" title={about.title}>
        <div className="grid gap-6">
          <Prose>
            <p>{about.smail}</p>
          </Prose>
          <p className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-medium md:justify-start">
            <Rich text={about.smailLink} />
            <Rich text={about.sdaiaLink} />
          </p>
        </div>
      </Section>

      <Section id="contact" title={contact.title}>
        <div className="grid gap-6">
          <Prose>
            <p>{contact.text}</p>
          </Prose>
          <p>
            <ButtonMail address={EMAIL} />
          </p>
        </div>
      </Section>
    </>
  );
}
