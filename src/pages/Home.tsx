import type { CSSProperties } from "react";
import { useCopy, useLang } from "../app/lang-context";
import { ButtonLink, ButtonMail, LinkArrow, SocialButtons } from "../components/Button";
import { Awards } from "../components/Awards";
import { Countdown } from "../components/Countdown";
import { DayPlan } from "../components/DayPlan";
import { Note, Prose, Subheading } from "../components/content";
import { PersonCard } from "../components/PersonCard";
import { PAGE_WIDTH, Section } from "../components/Section";
import { Timeline } from "../components/Timeline";
import { TrackExplorer } from "../components/TrackExplorer";
import { EMAIL } from "../content/links";
import { Fact, FactNote, FactStrip } from "../components/Facts";
import { personById } from "../content/people";
import { datesStatus, formatDate, isoDate } from "../lib/dates";
import { Helix } from "../motion/Helix";
import { RiseWords } from "../motion/RiseWords";

export function Home() {
  const lang = useLang();
  const { home, common, tracks } = useCopy();
  const { hero } = home;

  return (
    <>
      <section className={`${PAGE_WIDTH} pb-16 pt-10 md:pb-24 md:pt-16`}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:gap-16">
          <div className="text-center lg:text-start">
            <h1 className="text-display mx-auto max-w-[13ch] lg:mx-0 leading-[1.02] tracking-tight rtl:max-w-none rtl:leading-[1.25] rtl:tracking-normal">
              <RiseWords text={hero.title} />
            </h1>
            <p className="rise mx-auto mt-8 max-w-2xl text-xl text-ink-2 md:text-2xl lg:mx-0" style={{ "--i": 6 } as CSSProperties}>
              {hero.lead}
            </p>
            <div className="rise mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 lg:justify-start" style={{ "--i": 8 } as CSSProperties}>
              <ButtonLink page="papers">{hero.cta}</ButtonLink>
              <LinkArrow page="program">{hero.ctaProgram}</LinkArrow>
            </div>
            <Countdown className="rise mt-10" />
          </div>
          <div className="mx-auto w-full max-w-[24rem] lg:max-w-none">
            <Helix label="" />
          </div>
        </div>

        <FactStrip className="rise mt-14" style={{ "--i": 10 } as CSSProperties}>
          <Fact icon="calendar" term={hero.factDate}>
            <time dateTime={isoDate("conference")}>{formatDate("conference", lang)}</time>
            <FactNote>{datesStatus === "proposed" ? common.proposed : ""}</FactNote>
          </Fact>
          <Fact icon="pin" term={hero.factPlace}>
            {hero.placeValue}
            <FactNote>{hero.placeNote}</FactNote>
          </Fact>
          <Fact icon="users" term={hero.factFormat}>
            {hero.formatValue}
            <FactNote>{hero.formatNote}</FactNote>
          </Fact>
          <Fact icon="mic" term={common.supervision.lead}>
            <img src="/images/sdaia-wordmark.svg" alt={common.supervision.logoAlt} width={173} height={60} fetchPriority="high" decoding="async" className="mx-auto h-12 w-auto sm:mx-0" />
          </Fact>
        </FactStrip>
      </section>

      <Section id="dates" title={home.dates.title}>
        <div className="grid gap-8">
          <Timeline
            items={[
              { key: "submission", label: home.dates.submission },
              { key: "notification", label: home.dates.notification },
              { key: "finalPapers", label: home.dates.finalPapers },
              { key: "conference", label: home.dates.conference },
            ]}
          />
          <Note>{home.dates.note}</Note>
        </div>
      </Section>

      <Section id="tracks" title={tracks.title}>
        <TrackExplorer />
      </Section>

      <Section id="day" title={home.day.title}>
        <div className="grid gap-10">
          <p className="max-w-2xl text-xl text-ink-2">{home.day.intro}</p>
          <DayPlan items={home.day.items} time={home.day.time} />
          <p>
            <LinkArrow page="program">{home.day.link}</LinkArrow>
          </p>
        </div>
      </Section>

      <Section id="registration" title={home.registration.title}>
        <div className="grid gap-6">
          <Prose>
            <p>{home.registration.text}</p>
          </Prose>
          <div className="flex justify-center md:justify-start">
            <ButtonLink page="registration">{home.registration.link}</ButtonLink>
          </div>
        </div>
      </Section>

      <Section id="about" title={home.about.title}>
        <div className="grid gap-10">
          <div className="grid max-w-2xl gap-5 text-xl">
            <p>{home.about.p1}</p>
            <p className="text-ink-2">{home.about.p2}</p>
          </div>
          <div className="grid gap-4">
            <Subheading>{home.awards.title}</Subheading>
            <Awards items={home.awards.items} />
          </div>
        </div>
      </Section>

      <Section id="chairs" title={home.people.title}>
        <div className="grid gap-8">
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            <PersonCard person={personById("baharoon")} size="card" />
            <PersonCard person={personById("aldeeri")} size="card" />
          </div>
          <p>
            <LinkArrow page="organizers">{home.people.link}</LinkArrow>
          </p>
        </div>
      </Section>

      <Section id="sponsors" title={home.sponsors.title} tint>
        <div className="grid gap-5">
          <Prose>
            <p>{home.sponsors.text}</p>
          </Prose>
          <p>
            <LinkArrow page="sponsors">{home.sponsors.link}</LinkArrow>
          </p>
        </div>
      </Section>

      <Section id="contact" title={home.contact.title}>
        <div className="grid gap-5">
          <Prose>
            <p>{home.contact.text}</p>
          </Prose>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <ButtonMail address={EMAIL} />
            <SocialButtons />
          </div>
        </div>
      </Section>
    </>
  );
}
