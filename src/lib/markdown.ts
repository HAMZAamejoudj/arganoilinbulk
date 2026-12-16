/**
 * Small parser for the content files in src/content/<locale>/.
 *
 *   ---                     front matter: key: value
 *   ## Title {#id .split img=press nav=Overview}
 *   paragraph, - list, 1. list, | table |, > callout, ### group heading
 *   ::component argument
 *   **bold**, [label](/path), {{referenceKey}}
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "callout"; text: string }
  | { type: "component"; name: string; arg: string };

export interface Group { title: string; id: string; blocks: Block[] }
export interface Section {
  id: string; title: string; layout: string; tone: string; img?: string; nav?: string;
  blocks: Block[]; groups: Group[];
}
export interface Doc { meta: Record<string, string>; sections: Section[] }

const cells = (line: string) => line.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function parse(source: string): Doc {
  const text = source.replace(/\r\n/g, "\n");
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!fm) throw new Error("Missing front matter");
  const meta: Record<string, string> = {};
  for (const line of fm[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const sections: Section[] = [];
  let target: Block[] | null = null;

  for (const chunk of text.slice(fm[0].length).split(/\n{2,}/)) {
    const lines = chunk.split("\n").filter((l) => l.trim());
    if (!lines.length) continue;
    const first = lines[0];

    if (first.startsWith("## ")) {
      const m = /^## (.*?)\s*\{(.*)\}$/.exec(first);
      if (!m) throw new Error(`Section needs attributes: ${first}`);
      const s: Section = { id: "", title: m[1], layout: "prose", tone: "", blocks: [], groups: [] };
      for (const part of m[2].match(/nav=.*$|\S+/g) ?? []) {
        if (part.startsWith("#")) s.id = part.slice(1);
        else if (/^\.(dark|band)$/.test(part)) s.tone = part.slice(1);
        else if (part.startsWith(".")) s.layout = part.slice(1);
        else if (part.startsWith("img=")) s.img = part.slice(4);
        else if (part.startsWith("nav=")) s.nav = part.slice(4);
        else throw new Error(`Unknown attribute ${part}`);
      }
      sections.push(s);
      target = s.blocks;
      continue;
    }
    if (!target) throw new Error(`Text before the first section: ${first}`);
    const section = sections[sections.length - 1];

    if (first.startsWith("### ")) {
      const g: Group = { title: first.slice(4), id: `${section.id}-${section.groups.length + 1}`, blocks: [] };
      section.groups.push(g);
      target = g.blocks;
      if (lines.length > 1) target.push({ type: "p", text: lines.slice(1).join(" ") });
    } else if (first.startsWith("::")) {
      const [name, ...arg] = first.slice(2).split(" ");
      target.push({ type: "component", name, arg: arg.join(" ") });
    } else if (first.startsWith("|")) {
      target.push({ type: "table", head: cells(first), rows: lines.slice(2).map(cells) });
    } else if (first.startsWith("- ")) {
      target.push({ type: "ul", items: lines.map((l) => l.replace(/^- /, "")) });
    } else if (/^\d+\. /.test(first)) {
      target.push({ type: "ol", items: lines.map((l) => l.replace(/^\d+\. /, "")) });
    } else if (first.startsWith("> ")) {
      target.push({ type: "callout", text: lines.map((l) => l.replace(/^> ?/, "")).join(" ") });
    } else {
      target.push({ type: "p", text: lines.join(" ") });
    }
  }
  return { meta, sections };
}

/** Plain text of inline markup, for JSON-LD and search. */
export const plain = (s: string) => s.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
