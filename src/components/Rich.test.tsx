import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { LangProvider } from "../app/lang-context";
import { Rich } from "./Rich";

function show(text: string, lang: "en" | "ar" = "en") {
  render(
    <MemoryRouter>
      <LangProvider lang={lang}>
        <p>
          <Rich text={text} />
        </p>
      </LangProvider>
    </MemoryRouter>,
  );
}

describe("Rich", () => {
  it("links to a page in the current language", () => {
    show('See the <a href="page:papers#ethics">policies</a> now');
    expect(screen.getByRole("link", { name: "policies" })).toHaveAttribute("href", "/papers/#ethics");
  });

  it("keeps the Arabic prefix", () => {
    show('<a href="page:program">البرنامج</a>', "ar");
    expect(screen.getByRole("link")).toHaveAttribute("href", "/ar/program/");
  });

  it("opens outside links safely", () => {
    show('<a href="https://example.org/">site</a>');
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("writes dates from the one dates file in the page language", () => {
    show("Papers are due on {date:submission}.");
    expect(document.querySelector("time")).toHaveAttribute("datetime", "2027-04-30");
    expect(document.querySelector("time")).toHaveTextContent("30 April 2027");
  });

  it("never turns text into markup", () => {
    show("<b>not bold</b> and <strong>bold</strong>");
    expect(document.querySelector("b")).toBeNull();
    expect(document.querySelector("strong")).toHaveTextContent("bold");
  });
});
