import { useCopy } from "../app/lang-context";
import { ButtonMail, LinkArrow } from "../components/Button";
import { Prose, Row, Rows } from "../components/content";
import { PageHead, Section } from "../components/Section";
import { Rich } from "../components/Rich";

export function Registration() {
  const { registration } = useCopy();
  const { attend, scholarships, contact } = registration;

  return (
    <>
      <PageHead title={registration.title} lead={registration.lead} />

      <Section id="register" title={attend.title}>
        <div className="grid gap-8">
          <Rows>
            <Row icon="calendar" term={attend.factDate}>
              <Rich text="{date:conference}" />
              <span className="block text-sm text-ink-3">{attend.factDateNote}</span>
            </Row>
            <Row icon="pin" term={attend.factPlace}>
              {attend.factPlaceValue}
              <span className="block text-sm text-ink-3">{attend.factPlaceNote}</span>
            </Row>
            <Row icon="users" term={attend.factCapacity}>
              {attend.factCapacityValue}
              <span className="block text-sm text-ink-3">{attend.factCapacityNote}</span>
            </Row>
          </Rows>
          <Prose>
            <p>{attend.fees}</p>
            <p>{attend.virtual}</p>
            <p>
              <Rich text={attend.news} />
            </p>
          </Prose>
        </div>
      </Section>

      <Section id="scholarships" title={scholarships.title}>
        <div className="grid gap-6">
          <Prose>
            <p>{scholarships.text}</p>
          </Prose>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <a
              href="https://smail.org.sa/students.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-medium underline decoration-rule-strong underline-offset-4 transition-colors duration-150 hover:text-red-deep hover:decoration-current"
            >
              {scholarships.program}
            </a>
            <LinkArrow page="news">{scholarships.news}</LinkArrow>
          </div>
        </div>
      </Section>

      <Section id="contact" title={contact.title}>
        <div className="grid gap-6">
          <Prose>
            <p>{contact.text}</p>
          </Prose>
          <p>
            <ButtonMail address="admin@smail.org.sa" />
          </p>
        </div>
      </Section>
    </>
  );
}
