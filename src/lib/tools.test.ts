// @ts-expect-error - provided by the Bun test runner
import { describe, expect, test } from "bun:test";
import { stripTracking, buildUtm, slugify, contrastRatio, phishingHeuristics, csvToJson } from "./tools";
import { EVERYDAY_TOOLS, getEverydayToolExample, runEverydayTool } from "./everyday-tools";

describe("toolkit", () => {
  test("stripTracking removes utm and fbclid, keeps real params", () => {
    expect(stripTracking("https://a.com/p?id=4&utm_source=x&fbclid=y")).toBe("https://a.com/p?id=4");
  });
  test("buildUtm adds campaign params", () => {
    expect(buildUtm("a.com", { source: "s", medium: "m", campaign: "c" })).toBe(
      "https://a.com/?utm_source=s&utm_medium=m&utm_campaign=c",
    );
  });
  test("slugify", () => {
    expect(slugify("Hello World — Café!")).toBe("hello-world-cafe");
  });
  test("black on white contrast is 21:1", () => {
    expect(contrastRatio("#000000", "#ffffff")).toBe(21);
  });
  test("phishing heuristics flag http + sensitive keyword + abuse TLD", () => {
    const r = phishingHeuristics("http://secure-login.example.xyz");
    expect(r.flags.length).toBe(3);
    expect(phishingHeuristics("https://stripe.com").flags.length).toBe(0);
  });
  test("csvToJson", () => {
    expect(csvToJson("a,b\n1,2")).toEqual([{ a: "1", b: "2" }]);
  });
  test("everyday toolkit contains 50 tools with unique ids", () => {
    expect(EVERYDAY_TOOLS).toHaveLength(50);
    expect(new Set(EVERYDAY_TOOLS.map((tool) => tool.id)).size).toBe(50);
  });
  test("date helpers count days and reject impossible dates", () => {
    expect(runEverydayTool("days-between", "2026-12-01, 2026-12-04")).toContain("3 days");
    expect(() => runEverydayTool("weekday", "2026-02-30")).toThrow("does not exist");
  });
  test("ISO week numbering handles dates at the year boundary", () => {
    expect(runEverydayTool("week-number", "2021-01-01")).toContain("Week 53 of 2020");
    expect(runEverydayTool("week-number", "2021-01-04")).toContain("Week 1 of 2021");
  });
  test("date examples stay current instead of aging out", () => {
    const now = new Date("2026-12-31T12:00:00.000Z");
    expect(getEverydayToolExample("days-until", now)).toBe("2027-01-30");
    expect(runEverydayTool("days-until", getEverydayToolExample("days-until", now), now)).toBe("30 days to go.");
  });
  test("date helpers use a supplied current date for age and birthday countdown", () => {
    const now = new Date("2026-06-15T12:00:00.000Z");
    expect(runEverydayTool("age", "2000-06-15", now)).toBe("26 years, 0 months, and 0 days old.");
    expect(runEverydayTool("birthday-countdown", "2000-06-20", now)).toContain("5 days");
  });
  test("money helpers calculate bill splits and discount totals", () => {
    expect(runEverydayTool("split-bill", "96, 4")).toContain("$24.00 each");
    expect(runEverydayTool("discount", "80, 25")).toContain("$60.00");
  });
  test("simple writing tools produce editable starter copy", () => {
    expect(runEverydayTool("thank-you", "helping me move")).toContain("Thank you so much");
    expect(runEverydayTool("checklist", "prepare for a trip")).toContain("☐ Gather what you need");
  });
});
