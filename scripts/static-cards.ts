// Writes crawler-readable static pages into the build output:
//   dist/public/soc105/index.html        (SOC 105 landing: links to every SOC page, grouped by exam)
//   dist/public/soc105/cards/index.html  (built index.html + every card as plain HTML)
//   dist/public/soc105/cards.json        (same data)
//   dist/public/sitemap.xml              (every page that GitHub Pages serves with HTTP 200)
// The app's script tags are kept, so React replaces the static markup on load.
// Run after `vite build`: pnpm build:cards
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { EXAMS, UNITS } from "../client/src/components/soc105/units";
import { CURATED_CARDS, type CardLine, type StudyCard } from "../client/src/components/soc105/cards";

const OUT = "dist/public";
const SITE = (process.env.SITE_URL ?? "https://mynoxys.github.io/day1_mechanics_mastery/").replace(/\/?$/, "/");

// Same deck rule as pages/soc105/SOC105Cards.tsx: curated deck, else "tell apart" sets.
function cardsFor(u: (typeof UNITS)[number]): StudyCard[] {
  const curated = CURATED_CARDS.filter((c) => c.unitId === u.id);
  if (curated.length) return curated;
  return u.contrastSets
    .filter((s) => !s.crossUnit)
    .map((s) => ({ id: `${s.id}:cs`, unitId: u.id, front: s.title, back: [s.axis], test: s.test }));
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const line = (l: CardLine) =>
  typeof l === "string" ? `<li>${esc(l)}</li>` : `<li><strong>${esc(l[0])}</strong>: ${esc(l[1])}</li>`;

const units = UNITS.map((u) => ({ id: u.id, title: `Unit ${u.number}: ${u.title}`, cards: cardsFor(u) }));

const body = units
  .map(
    (u) =>
      `<section><h2>${esc(u.title)}</h2>\n` +
      u.cards
        .map(
          (c) =>
            `<article><h3>${esc(c.front)}</h3>` +
            (c.frontSub ? `<p>${esc(c.frontSub)}</p>` : "") +
            `<ul>${c.back.map(line).join("")}</ul>` +
            (c.test ? `<p><em>Test: ${esc(c.test)}</em></p>` : "") +
            `</article>`,
        )
        .join("\n") +
      `</section>`,
  )
  .join("\n");

const indexPath = join(OUT, "index.html");
if (!existsSync(indexPath)) throw new Error(`${indexPath} missing — run vite build first`);
const shell = readFileSync(indexPath, "utf8");
if (!shell.includes('<div id="root"></div>')) throw new Error('no <div id="root"></div> in index.html');

// Built index.html with its own <title> and static markup inside #root.
// The source <title> is malformed (a leftover physics title), so replace the whole first <title>…</title>.
function page(title: string, inner: string): string {
  return shell
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace('<div id="root"></div>', `<div id="root"><main>\n${inner}\n</main></div>`);
}
function write(rel: string, content: string) {
  const full = join(OUT, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
}

// ---- soc105/cards/ + cards.json
write("soc105/cards/index.html", page("SOC 105 Flashcards", `<h1>SOC 105 Flashcards</h1>\n${body}`));
write("soc105/cards.json", JSON.stringify({ units }, null, 2));

// ---- soc105/ landing. Exam → units mapping comes from EXAMS in components/soc105/units/index.ts.
const li = (href: string, label: string, desc: string) => `<li><a href="${href}">${esc(label)}</a> — ${esc(desc)}</li>`;
const examSections = EXAMS.map((e) => {
  const when = e.date ? ` (in class, ${e.date})` : " (date not announced)";
  const items = UNITS.filter((u) => e.units.includes(u.id))
    .map((u) => li(`unit/${u.id}`, `Unit ${u.number}: ${u.title}`, u.subtitle))
    .join("");
  return `<section><h2>${esc(e.label)}${esc(when)}: ${e.units.length} units, ${e.length} questions</h2><ul>${items}</ul></section>`;
}).join("\n");
const landing =
  `<h1>SOC 105: Introduction to Sociology</h1>\n` +
  `<p>Study tools for SOC 105. The deck covers Units 1–6, 8–11, and 13–14 (Unit 7 is not on Exam 2 and Unit 12 is not on Exam 3).</p>\n` +
  `<section><h2>Study tools</h2><ul>` +
  li("cards/", "Flashcards", "every card for every unit, grouped by unit (also as cards.json)") +
  li("cards.json", "Flashcards (JSON)", "the same card data, machine-readable") +
  li("drill", "Drill", "one question at a time with instant feedback; misses come back until you get them") +
  li("exam", "Mock exam", "scantron-style practice exam, scored by question type and unit, with every option explained") +
  `</ul></section>\n` +
  `<p>Unit guides, Drill, and Mock exam need JavaScript to load. Flashcards work without it.</p>\n` +
  examSections;
write("soc105/index.html", page("SOC 105: Introduction to Sociology", landing));

// ---- sitemap.xml: only pages Pages serves with HTTP 200. SPA routes (e.g. /soc105/unit/u1)
// load in browsers via 404.html but return HTTP 404, so they are left out.
const urls = ["", "soc105/", "soc105/cards/"];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n") +
    `\n</urlset>\n`,
);
console.log(`static pages: soc105/, soc105/cards/ (${units.reduce((n, u) => n + u.cards.length, 0)} cards, ${units.length} units), sitemap.xml`);
