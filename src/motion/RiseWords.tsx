import { Fragment, type CSSProperties } from "react";

/** A headline whose words rise in one after another on load. Plain CSS, so the words are real text for readers and search. */
export function RiseWords({ text, from = 0 }: { text: string; from?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-bottom">
            <span className="rise inline-block" style={{ "--i": from + index } as CSSProperties}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
