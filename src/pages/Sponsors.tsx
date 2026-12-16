import { useCopy } from "../app/lang-context";
import { ButtonMail } from "../components/Button";
import { Prose, Row, Rows } from "../components/content";
import { PAGE_WIDTH, PageHead, Section } from "../components/Section";
import { Supervision } from "../components/Supervision";

export function Sponsors() {
  const { sponsors } = useCopy();

  return (
    <>
      <PageHead title={sponsors.meta.title} lead={sponsors.lead} />

      <div className={`${PAGE_WIDTH} pb-16 md:pb-24`}>
        <Supervision />
      </div>

      <Section id="tiers" title={sponsors.tiers.title}>
        <Rows>
          {sponsors.tiers.items.map((tier) => (
            <Row key={tier.name} icon="star" term={tier.name}>
              <Prose>
                <ul>
                  {tier.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </Prose>
            </Row>
          ))}
        </Rows>
      </Section>

      <Section id="contact" title={sponsors.contact.title}>
        <div className="grid gap-8">
          <Prose>
            <p>{sponsors.contact.text}</p>
          </Prose>
          <p>
            <ButtonMail address="admin@smail.org.sa" variant="primary" />
          </p>
        </div>
      </Section>
    </>
  );
}
