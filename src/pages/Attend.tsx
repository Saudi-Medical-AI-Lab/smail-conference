import { useCopy } from "../app/lang-context";
import { ButtonMail } from "../components/Button";
import { Faq, Note, Prose, Row, Rows, Subheading } from "../components/content";
import { Rich } from "../components/Rich";
import { PageHead, Section } from "../components/Section";

export function Attend() {
  const { attend } = useCopy();
  const { venue, participants, faq, contact } = attend;

  return (
    <>
      <PageHead title={attend.meta.title} lead={attend.lead} />

      <Section id="venue" title={venue.title}>
        <div className="grid gap-10">
          <Rows>
            <Row icon="calendar" term={venue.date}>
              <Rich text={venue.dateValue} />
              <Note>{venue.dateNote}</Note>
            </Row>
            <Row icon="pin" term={venue.city}>
              {venue.cityValue}
              <Note>{venue.cityNote}</Note>
            </Row>
            <Row icon="pin" term={venue.place}>
              {venue.placeValue}
              <Note>{venue.placeNote}</Note>
            </Row>
          </Rows>
          <div id="travel" className="grid scroll-mt-6 gap-4">
            <Subheading>{venue.travelTitle}</Subheading>
            <Prose>
              <p>{venue.travelText}</p>
            </Prose>
          </div>
        </div>
      </Section>

      <Section id="participants" title={participants.title}>
        <Rows>
          <Row icon="users" term={participants.modeTerm}>{participants.modeText}</Row>
          <Row icon="globe" term={participants.languageTerm}>{participants.languageText}</Row>
          <Row icon="shield" term={participants.conductTerm}>{participants.conductText}</Row>
          <Row icon="plane" term={<span id="visa">{participants.visaTerm}</span>}>{participants.visaText}</Row>
        </Rows>
      </Section>

      <Section id="faq" title={faq.title}>
        <Faq items={faq.items.map((item) => ({ question: item.question, answer: <Rich text={item.answer} /> }))} />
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
