import { describe, expect, it } from "vitest";
import { createDbBundle } from "../db/client";
import { seedFullPortalDatabase } from "../db/engine";
import { getTournamentFullView } from "../db/queries";
import { formatGroupTable } from "./formatters";
import {
  fit,
  renderPreTable,
  renderWidgetTable,
  visualWidth,
  wrap
} from "./text-layout";

function preLines(html: string): string[] {
  const match = html.match(/<pre>([\s\S]*?)<\/pre>/);
  const body = (match?.[1] ?? "")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"');
  return body.split("\n");
}

describe("telegram text layout", () => {
  it("fits a long name to an exact width and keeps cyrillic at width 1", () => {
    const fitted = fit("Джек и бобовый стебель", 10);
    expect(visualWidth(fitted)).toBe(10);
    expect(fitted.endsWith("…")).toBe(true);
    expect(visualWidth("А")).toBe(1);
    expect(visualWidth("😀")).toBe(2);
  });

  it("wraps on words and splits a single overlong word", () => {
    expect(wrap("альфа бета гамма", 11)).toEqual(["альфа бета", "гамма"]);
    const pieces = wrap("Оченьдлинноеслово", 6);
    expect(pieces.length).toBeGreaterThan(1);
    for (const piece of pieces) {
      expect(visualWidth(piece)).toBeLessThanOrEqual(6);
    }
  });

  it("keeps a pre row within 32 columns and escapes markup in the widget table", () => {
    const headers = ["#", "Имя", "И", "ВНП", "О", "Δ"];
    const columns = [
      { width: 2, align: "right" as const },
      { width: 10 },
      { width: 2, align: "right" as const },
      { width: 5 },
      { width: 2, align: "right" as const },
      { width: 4, align: "right" as const }
    ];
    const pre = renderPreTable(headers, columns, [
      ["1*", "Джек и бобовый стебель", "3", "2-0-1", "6", "+5"]
    ]);
    for (const line of preLines(pre)) {
      expect(visualWidth(line)).toBeLessThanOrEqual(32);
    }
    expect(preLines(pre)[1]).toContain("…");

    const widget = renderWidgetTable(
      [
        { header: "Имя", share: 40 },
        { header: "И", share: 10 },
        { header: "В", share: 10 },
        { header: "Н", share: 10 },
        { header: "П", share: 10 },
        { header: "Очки", share: 10 },
        { header: "Слава", share: 10 }
      ],
      [["<Ахилл>", "3", "2", "0", "1", "6", "12:9"]]
    );
    expect(widget).toContain("<table");
    expect(widget).toContain("<th>Слава</th>");
    expect(widget).toContain("&lt;Ахилл&gt;");
    expect(widget).not.toContain("<Ахилл>");
  });

  it("renders a seeded group table inside the column budget", () => {
    const bundle = createDbBundle(":memory:");
    seedFullPortalDatabase(bundle, "2026-03-10");
    const view = getTournamentFullView("active", bundle);
    expect(view).toBeTruthy();
    const laid = formatGroupTable(view!, "A");
    for (const line of preLines(laid.text)) {
      expect(visualWidth(line)).toBeLessThanOrEqual(32);
    }
    expect(laid.widgetHtml).toContain("<th>Ст.</th>");
    expect(laid.widgetHtml).toContain("Группа A · Турнирная таблица");
    bundle.sqlite.close();
  });
});
