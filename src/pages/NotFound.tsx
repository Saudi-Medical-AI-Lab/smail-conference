import { useCopy } from "../app/lang-context";
import { ButtonLink } from "../components/Button";
import { PageHead, PAGE_WIDTH } from "../components/Section";

export function NotFound() {
  const { notFound } = useCopy().common;
  return (
    <>
      <PageHead title={notFound.title} lead={notFound.text} />
      <div className={PAGE_WIDTH}>
        <ButtonLink page="home">{notFound.back}</ButtonLink>
      </div>
    </>
  );
}
