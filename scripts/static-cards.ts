// Writes crawler-readable copies of the SOC 105 flashcards into the build output:
//   dist/public/soc105/cards/index.html  (built index.html + every card as plain HTML)
//   dist/public/soc105/cards.json        (same data)
// The app's script tags are kept, so React replaces the static markup on load.
// Run after `vite build`: pnpm build:cards
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { UNITS } from "../client/src/components/soc105/units";
import { CURATED_CARDS, type CardLine, type StudyCard } from "../client/src/components/soc105/cards";

const OUT = "dist/public";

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
const html = readFileSync(indexPath, "utf8").replace(
  '<div id="root"></div>',
  `<div id="root"><main><h1>SOC 105 Flashcards</h1>\n${body}\n</main></div>`,
);
if (!html.includes("<h1>SOC 105 Flashcards</h1>")) throw new Error('no <div id="root"></div> in index.html');

mkdirSync(join(OUT, "soc105/cards"), { recursive: true });
writeFileSync(join(OUT, "soc105/cards/index.html"), html);
writeFileSync(join(OUT, "soc105/cards.json"), JSON.stringify({ units }, null, 2));
console.log(`static cards: ${units.reduce((n, u) => n + u.cards.length, 0)} cards, ${units.length} units`);
