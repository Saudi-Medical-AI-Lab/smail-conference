import { useCopy } from "../app/lang-context";
import { ButtonMail } from "../components/Button";
import { Faq, Prose } from "../components/content";
import { FactCards, InfoCards } from "../components/InfoCards";
import { PageNav } from "../components/PageNav";
import { Rich } from "../components/Rich";
import { PageHead, Section } from "../components/Section";
import { EMAIL } from "../content/links";

export function Attend() {
  const { attend } = useCopy();
  const { venue, participants, faq, contact } = attend;

  return (
    <>
      <PageHead title={attend.meta.title} lead={attend.lead} />

      <PageNav
        items={[
          { id: "venue", label: venue.title },
          { id: "participants", label: participants.title },
          { id: "faq", label: faq.title },
          { id: "contact", label: contact.title },
        ]}
      />

      <Section id="venue" title={venue.title}>
        <div className="grid gap-4">
          <FactCards
            items={[
              { icon: "calendar", term: venue.date, value: <Rich text={venue.dateValue} />, note: venue.dateNote },
              { icon: "pin", term: venue.city, value: venue.cityValue, note: venue.cityNote },
              { icon: "pin", term: venue.place, value: venue.placeValue, note: venue.placeNote },
            ]}
          />
          <div id="travel" className="scroll-mt-14">
            <InfoCards items={[{ icon: "plane", title: venue.travelTitle, text: venue.travelText }]} className="md:grid-cols-1" />
          </div>
        </div>
      </Section>

      <Section id="participants" title={participants.title}>
        <InfoCards
          className="sm:grid-cols-2"
          items={[
            { icon: "users", title: participants.modeTerm, text: participants.modeText },
            { icon: "globe", title: participants.languageTerm, text: participants.languageText },
            { icon: "shield", title: participants.conductTerm, text: participants.conductText },
            { icon: "plane", title: participants.visaTerm, text: participants.visaText },
          ]}
        />
      </Section>

      <Section id="faq" title={faq.title}>
        <Faq items={faq.items.map((item) => ({ question: item.question, answer: <Rich text={item.answer} /> }))} />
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
