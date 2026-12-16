import { useCopy } from "../app/lang-context";
import { Awards } from "../components/Awards";
import { ButtonMail } from "../components/Button";
import { Faq, Note, Prose } from "../components/content";
import { Icon, type IconName } from "../components/Icon";
import { PageNav } from "../components/PageNav";
import { PageHead, Section } from "../components/Section";
import { Steps } from "../components/Steps";
import { Timeline } from "../components/Timeline";
import { TrackExplorer } from "../components/TrackExplorer";
import { EMAIL } from "../content/links";
import { Reveal } from "../motion/Reveal";

const FORMAT_ICONS: IconName[] = ["file", "file", "poster", "monitor"];

export function Papers() {
  const { papers, tracks } = useCopy();
  const { review, dates, formats, awards, ethics } = papers;

  const policies = [
    { question: ethics.reviewTitle, answer: <p>{ethics.coiBody}</p> },
    { question: ethics.dataTitle, answer: <p>{ethics.dataBody}</p> },
    { question: ethics.publicationTitle, answer: <p>{ethics.publicationBody}</p> },
    { question: ethics.misconductTitle, answer: <p>{ethics.misconductBody}</p> },
  ];

  return (
    <>
      <PageHead title={papers.meta.title} lead={papers.lead} />

      <PageNav
        items={[
          { id: "dates", label: dates.title },
          { id: "tracks", label: tracks.title },
          { id: "review", label: review.title },
          { id: "formats", label: formats.title },
          { id: "ethics", label: ethics.title },
        ]}
      />

      <Section id="dates" title={dates.title}>
        <div className="grid gap-6">
          <Timeline
            items={[
              { key: "submission", label: dates.submission },
              { key: "notification", label: dates.notification },
              { key: "finalPapers", label: dates.finalPapers },
              { key: "conference", label: dates.conference },
            ]}
          />
          <Note>{dates.note}</Note>
        </div>
      </Section>

      <Section id="tracks" title={tracks.title}>
        <TrackExplorer />
      </Section>

      <Section id="review" title={review.title}>
        <div className="grid gap-8">
          <Prose>
            <p>{review.intro}</p>
          </Prose>
          <Steps items={review.steps} />
          <Prose>
            <p>{review.criteria}</p>
            <p>{review.chairs}</p>
            <p>
              <strong className="font-medium">{review.publicationTitle}.</strong> {review.publicationText}
            </p>
          </Prose>
        </div>
      </Section>

      <Section id="formats" title={formats.title}>
        <div className="grid gap-8">
          <Prose>
            <p>{formats.intro}</p>
          </Prose>
          <Reveal each as="ul" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {formats.items.map((item, index) => (
              <li key={item.term} className="rounded-[2px] border border-rule p-7 transition-colors sm:p-6 duration-200 hover:border-ink">
                <Icon name={FORMAT_ICONS[index] ?? "file"} className="mx-auto size-6 text-red sm:mx-0" />
                <h3 className="mt-4 text-xl font-medium">{item.term}</h3>
                <p className="mt-2 text-ink-2">{item.text}</p>
              </li>
            ))}
          </Reveal>
          <h3 className="text-xl font-medium">{awards.title}</h3>
          <Awards items={awards.items} />
        </div>
      </Section>

      <Section id="ethics" title={ethics.title}>
        <div className="grid gap-8">
          <Faq items={policies} />
          <Prose>
            <p>{ethics.contact}</p>
          </Prose>
          <p>
            <ButtonMail address={EMAIL} />
          </p>
        </div>
      </Section>
    </>
  );
}
