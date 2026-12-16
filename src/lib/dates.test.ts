import { describe, expect, it } from "vitest";
import { dayNumber, formatDate, isoDate, monthName, timeToConference } from "./dates";
import { direction, langFromPath, pageFromPath, pathFor } from "./lang";

describe("dates", () => {
  it("writes each date in the page language from the one dates file", () => {
    expect(isoDate("conference")).toBe("2027-09-28");
    expect(formatDate("conference", "en")).toBe("28 September 2027");
    expect(formatDate("conference", "ar")).toContain("٢٠٢٧");
    expect(monthName("submission", "en")).toBe("April");
    expect(dayNumber("submission")).toBe(30);
  });

  it("counts down to the conference start and stops once it has started", () => {
    const start = new Date("2027-09-28T09:00:00+03:00").getTime();
    expect(timeToConference(start - (2 * 86_400 + 3 * 3600 + 4 * 60 + 5) * 1000)).toEqual({ days: 2, hours: 3, minutes: 4, seconds: 5 });
    expect(timeToConference(start)).toBeNull();
    expect(timeToConference(start + 1000)).toBeNull();
  });
});

describe("routes", () => {
  it("builds and reads page paths in both languages", () => {
    expect(pathFor("en", "home")).toBe("/");
    expect(pathFor("ar", "home")).toBe("/ar/");
    expect(pathFor("ar", "papers", "ethics")).toBe("/ar/papers/#ethics");
    expect(langFromPath("/ar/program/")).toBe("ar");
    expect(langFromPath("/program/")).toBe("en");
    expect(pageFromPath("/ar/program/")).toBe("program");
    expect(pageFromPath("/")).toBe("home");
    expect(direction("ar")).toBe("rtl");
  });
});
