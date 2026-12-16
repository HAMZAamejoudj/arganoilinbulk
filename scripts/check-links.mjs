// Crawls a running site and checks internal links, anchors, images and head tags.
// Usage: npm run build && npm run start   then   npm run check:links -- http://localhost:3000
const base = process.argv[2] ?? "http://localhost:3000";
const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.arganoilinbulk.com").replace(/\/$/, "");
const pages = new Map(), assets = new Map(), problems = [], anchors = [];
const decode = (s) => s.replaceAll("&amp;", "&");

async function visit(path) {
  if (pages.has(path)) return;
  pages.set(path, null);
  const res = await fetch(base + path, { redirect: "manual" });
  const html = await res.text();
  if (res.status !== 200) { problems.push(`${res.status} ${path}`); return; }
  pages.set(path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`h1 count on ${path}`);
  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
  if (canonical !== site + (path === "/" ? "" : path)) problems.push(`canonical on ${path}: ${canonical}`);
  const langs = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)];
  if (langs.length !== 5) problems.push(`hreflang count ${langs.length} on ${path}`);
  for (const [, , href] of langs) await visit(decode(href).slice(site.length) || "/");
  for (const m of html.matchAll(/<a[^>]+href="([^"]+)"/g)) {
    const href = decode(m[1]);
    if (!href.startsWith("/") && !href.startsWith("#")) continue;
    const url = new URL(href, base + path);
    if (url.hash) anchors.push([path, url.pathname, decodeURIComponent(url.hash.slice(1))]);
    await visit(url.pathname);
  }
  for (const m of html.matchAll(/<img[^>]+src="(\/[^"]+)"/g)) assets.set(decode(m[1]), path);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { problems.push(`bad JSON-LD on ${path}`); } }
}

await visit("/");
for (const [from, to, id] of anchors) if (pages.get(to) && !pages.get(to).has(id)) problems.push(`missing #${id} on ${to} (from ${from})`);
for (const [src, from] of assets) { const r = await fetch(base + src); if (!r.ok) problems.push(`${r.status} image ${src} on ${from}`); await r.arrayBuffer(); }
for (const p of ["/nope", "/fr/nope", "/products/fake-oil", "/ar/blog/fake", "/en/products/x"]) { const r = await fetch(base + p); if (r.status !== 404) problems.push(`expected 404, got ${r.status}: ${p}`); }
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(site.length) || "/");
for (const p of listed) if (!pages.get(p)) problems.push(`sitemap lists unreachable ${p}`);
for (const p of pages.keys()) if (pages.get(p) && !listed.includes(p)) problems.push(`not in sitemap: ${p}`);
console.log(`${pages.size} pages, ${anchors.length} anchor links, ${assets.size} images, ${listed.length} sitemap URLs`);
console.log(problems.length ? [...new Set(problems)].join("\n") : "No problems found");
process.exit(problems.length ? 1 : 0);
