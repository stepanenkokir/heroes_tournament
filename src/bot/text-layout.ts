import { deflateSync } from "node:zlib";

export const PRE_WIDTH = 32;
export const CARD_WIDTH = 36;

const WIDGET_HTML_BYTES = 32_768;
const WIDGET_DEFLATE_BYTES = 4_096;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function charWidth(char: string): number {
  const cp = char.codePointAt(0) ?? 0;
  if (cp === 0xfe0e || cp === 0xfe0f || cp === 0x200d) {
    return 0;
  }
  if (
    (cp >= 0x1f000 && cp <= 0x1faff) ||
    (cp >= 0x2600 && cp <= 0x27bf)
  ) {
    return 2;
  }
  return 1;
}

export function visualWidth(text: string): number {
  let width = 0;
  for (const char of text) {
    width += charWidth(char);
  }
  return width;
}

export function fit(
  text: string,
  width: number,
  align: "left" | "right" = "left"
): string {
  if (width <= 0) {
    return "";
  }
  const ellipsis = "…";
  let core = text;
  if (visualWidth(text) > width) {
    const budget = Math.max(0, width - visualWidth(ellipsis));
    let kept = "";
    let keptWidth = 0;
    for (const char of text) {
      const next = charWidth(char);
      if (keptWidth + next > budget) {
        break;
      }
      kept += char;
      keptWidth += next;
    }
    core = `${kept}${ellipsis}`;
  }
  const gap = width - visualWidth(core);
  if (gap <= 0) {
    return core;
  }
  const spaces = " ".repeat(gap);
  return align === "right" ? `${spaces}${core}` : `${core}${spaces}`;
}

export function wrap(text: string, width: number = CARD_WIDTH): string[] {
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  if (words.length === 0) {
    return [""];
  }
  const lines: string[] = [];
  let current = "";

  const pushHard = (word: string): string => {
    let rest = word;
    while (visualWidth(rest) > width) {
      let piece = "";
      let pieceWidth = 0;
      for (const char of rest) {
        const next = charWidth(char);
        if (pieceWidth + next > width) {
          break;
        }
        piece += char;
        pieceWidth += next;
      }
      if (!piece) {
        piece = rest.slice(0, 1);
      }
      lines.push(piece);
      rest = rest.slice(piece.length);
    }
    return rest;
  };

  for (const word of words) {
    if (visualWidth(word) > width) {
      if (current) {
        lines.push(current);
        current = "";
      }
      current = pushHard(word);
      continue;
    }
    const next = current ? `${current} ${word}` : word;
    if (visualWidth(next) <= width) {
      current = next;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function wrapHtml(text: string, width: number = CARD_WIDTH): string {
  return wrap(text, width)
    .map((line) => escapeHtml(line))
    .join("\n");
}

export interface PreColumn {
  width: number;
  align?: "left" | "right";
}

export function renderPreTable(
  headers: string[],
  columns: PreColumn[],
  rows: string[][]
): string {
  const renderLine = (cells: string[]): string =>
    cells
      .map((cell, index) =>
        fit(cell, columns[index]?.width ?? 0, columns[index]?.align ?? "left")
      )
      .join(" ");
  const lines = [renderLine(headers), ...rows.map((row) => renderLine(row))];
  return `<pre>${escapeHtml(lines.join("\n"))}</pre>`;
}

export interface WidgetColumn {
  header: string;
  share: number;
}

export function renderWidgetTable(columns: WidgetColumn[], rows: string[][]): string {
  const cols = columns
    .map((column) => `<col style="width:${column.share}%">`)
    .join("");
  const head = columns
    .map((column) => `<th>${escapeHtml(column.header)}</th>`)
    .join("");
  const body = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell) => `<td>${escapeHtml(cell)}</td>`)
          .join("")}</tr>`
    )
    .join("");
  return `<table style="width:100%;table-layout:fixed;border-collapse:collapse;user-select:text;-webkit-user-select:text"><colgroup>${cols}</colgroup><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

export function widgetHtmlFits(html: string): boolean {
  if (Buffer.byteLength(html, "utf8") > WIDGET_HTML_BYTES) {
    return false;
  }
  return deflateSync(Buffer.from(html, "utf8"), { level: 9 }).length <= WIDGET_DEFLATE_BYTES;
}
