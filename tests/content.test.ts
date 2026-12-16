import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { parse, type Block, type Doc } from "../src/lib/markdown.ts";
import { formatReference } from "../src/data/reference.ts";

const root = "src/content";
const locales = ["fr", "ar", "es"];
const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(join(dir, e.name)) : e.name.endsWith(".md") ? [join(dir, e.name)] : []));
const names = files(join(root, "en")).map((f) => f.slice(join(root, "en").length + 1).replaceAll("\\", "/"));
const raw = (l: string, n: string) => readFileSync(join(root, l, n), "utf8");
const load = (l: string, n: string) => parse(raw(l, n).replace(/\{\{(\w+)\}\}/g, (_, k: string) => formatReference(k, l)));

const shape = (b: Block) =>
  b.type === "table" ? `table ${b.head.length}x${b.rows.map((r) => r.length).join(",")}`
  : b.type === "ul" || b.type === "ol" ? `${b.type} ${b.items.length}`
  : b.type === "component" ? `${b.name} ${b.arg}` : b.type;
const outline = (d: Doc) => d.sections.map((s) => ({ id: s.id, layout: s.layout, tone: s.tone, img: s.img, nav: Boolean(s.nav), blocks: s.blocks.map(shape), groups: s.groups.map((g) => g.blocks.map(shape)) }));
const links = (l: string, n: string) => [...raw(l, n).matchAll(/\]\(([^)]+)\)/g)].map((m) => m[1]).sort();

test("every language has the same pages, sections, tables and links as English", () => {
  for (const l of locales) {
    assert.deepEqual(files(join(root, l)).length, names.length, l);
    for (const n of names) {
      assert.deepEqual(outline(load(l, n)), outline(load("en", n)), `${l}/${n}`);
      assert.deepEqual(links(l, n), links("en", n), `${l}/${n} links`);
    }
  }
});

test("table rows are complete", () => {
  for (const l of ["en", ...locales]) for (const n of names)
    for (const s of load(l, n).sections) for (const b of s.blocks)
      if (b.type === "table") for (const r of b.rows) assert.equal(r.length, b.head.length, `${l}/${n} #${s.id}: ${r[0]}`);
});

test("titles and descriptions are unique, present and a sensible length", () => {
  for (const l of ["en", ...locales]) {
    const seen = new Set<string>();
    for (const n of names) {
      const { title, description, h1, updated } = load(l, n).meta;
      assert.ok(title && description && h1 && /^\d{4}-\d\d-\d\d$/.test(updated), `${l}/${n}`);
      assert.ok(title.length <= 70, `${l}/${n} title ${title.length}`);
      assert.ok(description.length >= 90 && description.length <= 170, `${l}/${n} description ${description.length}`);
      assert.ok(!seen.has(title) && !seen.has(description), `${l}/${n} duplicate metadata`);
      seen.add(title).add(description);
    }
  }
});

test("section ids are unique and every image in the data exists", () => {
  for (const n of names) { const ids = load("en", n).sections.map((s) => s.id); assert.equal(new Set(ids).size, ids.length, n); assert.ok(ids.every(Boolean), n); }
  for (const m of readFileSync("src/data/images.ts", "utf8").matchAll(/src: "([^"]+)"/g)) assert.ok(existsSync(join("public", m[1])), m[1]);
});

test("unsupported claims do not reappear", () => {
  const banned = [/150\+/, /15\+ years/i, /100% (pure|organic|natural)/i, /trusted by \d/i, /prickly pear/i, /black soap/i, /ghassoul/i, /jojoba/i];
  for (const n of names) for (const b of banned) assert.doesNotMatch(raw("en", n), b, `${n} ${b}`);
});
