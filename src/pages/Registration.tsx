import { useCopy } from "../app/lang-context";
import { ButtonMail } from "../components/Button";
import { FactCards, InfoCards, type FactCardItem, type InfoCardItem } from "../components/InfoCards";
import { LinkCard } from "../components/LinkCard";
import { Prose } from "../components/content";
import { PageHead, Section } from "../components/Section";
import { Rich } from "../components/Rich";
import { EMAIL } from "../content/links";

export function Registration() {
  const { registration } = useCopy();
  const { attend, scholarships, contact } = registration;

  const facts: FactCardItem[] = [
    { icon: "calendar", term: attend.factDate, value: <Rich text="{date:conference}" />, note: attend.factDateNote },
    { icon: "pin", term: attend.factPlace, value: attend.factPlaceValue, note: attend.factPlaceNote },
    { icon: "users", term: attend.factCapacity, value: attend.factCapacityValue, note: attend.factCapacityNote },
  ];
  const updates: InfoCardItem[] = [
    { icon: "file", title: attend.feesTitle, text: attend.fees },
    { icon: "monitor", title: attend.virtualTitle, text: attend.virtual },
    { icon: "globe", title: attend.newsTitle, text: <Rich text={attend.news} /> },
  ];

  return (
    <>
      <PageHead title={registration.title} lead={registration.lead} />

      <Section id="register" title={attend.title}>
        <div className="grid gap-4">
          <FactCards items={facts} />
          <InfoCards items={updates} />
        </div>
      </Section>

      <Section id="scholarships" title={scholarships.title}>
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <Prose>
            <p>{scholarships.text}</p>
          </Prose>
          <div className="grid gap-4">
            <LinkCard href="https://smail.org.sa/students.html" title={scholarships.program} />
            <LinkCard page="news" title={scholarships.news} />
          </div>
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
