import { useCopy } from "../app/lang-context";
import { ButtonMail } from "../components/Button";
import { Prose, Subheading } from "../components/content";
import { PageHead, Section } from "../components/Section";

export function News() {
  const { news } = useCopy();

  return (
    <>
      <PageHead title={news.meta.title} lead={news.lead} />

      <Section id="updates" title={news.updates.title}>
        <ul className="border-b border-rule">
          {news.updates.items.map((item) => (
            <li key={item.title} className="grid max-w-2xl gap-2 border-t border-rule py-4">
              <Subheading>{item.title}</Subheading>
              <p className="text-lg text-ink-2">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" title={news.contact.title}>
        <div className="grid gap-8">
          <Prose>
            <p>{news.contact.text}</p>
          </Prose>
          <p>
            <ButtonMail address="admin@smail.org.sa" />
          </p>
        </div>
      </Section>
    </>
  );
}
