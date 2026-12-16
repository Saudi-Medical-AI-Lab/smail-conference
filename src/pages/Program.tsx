import { useCopy, useLang } from "../app/lang-context";
import { LinkArrow } from "../components/Button";
import { Fact, FactNote, FactStrip } from "../components/Facts";
import { Numbered, Prose, Row, Rows } from "../components/content";
import { PAGE_WIDTH, PageHead, Section } from "../components/Section";
import { datesStatus, formatDate, isoDate } from "../lib/dates";

export function Program() {
  const lang = useLang();
  const { program, common } = useCopy();
  const { facts } = program;

  return (
    <>
      <PageHead title={program.meta.title} lead={program.lead} />

      <div className={`${PAGE_WIDTH} pb-16 md:pb-24`}>
        <FactStrip>
          <Fact icon="calendar" term={facts.date}>
            <time dateTime={isoDate("conference")}>{formatDate("conference", lang)}</time>
            <FactNote>{datesStatus === "proposed" ? common.proposed : ""}</FactNote>
          </Fact>
          <Fact icon="pin" term={facts.place}>
            {facts.placeValue}
            <FactNote>{facts.placeNote}</FactNote>
          </Fact>
          <Fact icon="users" term={facts.format}>
            {facts.formatValue}
            <FactNote>{facts.formatNote}</FactNote>
          </Fact>
          <Fact icon="mic" term={common.supervision.lead}>
            <img src="/images/sdaia-wordmark.svg" alt={common.supervision.logoAlt} width={173} height={60} fetchPriority="high" decoding="async" className="mx-auto h-12 w-auto sm:mx-0" />
          </Fact>
        </FactStrip>
      </div>

      <Section id="sessions" title={program.sessions.title}>
        <Numbered items={program.sessions.items} columns />
      </Section>

      <Section id="presentation" title={program.presentation.title}>
        <div className="grid gap-8">
          <Prose>
            <p>{program.presentation.p1}</p>
            <p>{program.presentation.p2}</p>
          </Prose>
          <p>
            <LinkArrow page="papers">{program.presentation.link}</LinkArrow>
          </p>
        </div>
      </Section>

      <Section id="awards" title={program.awards.title}>
        <Rows>
          {program.awards.items.map((award) => (
            <Row key={award} icon="trophy" term={award} />
          ))}
        </Rows>
      </Section>

      <Section id="schedule" title={program.schedule.title}>
        <div className="grid gap-8">
          <Prose>
            <p>{program.schedule.text}</p>
          </Prose>
          <p>
            <LinkArrow page="news">{program.schedule.link}</LinkArrow>
          </p>
        </div>
      </Section>
    </>
  );
}
