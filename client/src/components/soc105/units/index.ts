// Unit registry. To add a unit: write unitN.ts (see ../types.ts) and add it to UNITS.
import type { Concept, ContrastSet, Question, Unit, UnitId } from "../types";
import { unit1 } from "./unit1";
import { unit2 } from "./unit2";
import { unit3 } from "./unit3";
import { unit4 } from "./unit4";
import { unit5 } from "./unit5";
import { unit6 } from "./unit6";
import { unit8 } from "./unit8";
import { unit9 } from "./unit9";
import { unit10 } from "./unit10";
import { unit11 } from "./unit11";
import { unit13 } from "./unit13";
import { unit14 } from "./unit14";

// Unit 7 (Identity) is not on Exam 2 and Unit 12 (Globalization) is not on Exam 3;
// both are intentionally not built yet.
export const UNITS: Unit[] = [unit1, unit2, unit3, unit4, unit5, unit6, unit8, unit9, unit10, unit11, unit13, unit14];

// In-class exams. Each gets its own hub view, mastery counter, mock, and drills.
export interface ExamDef {
  id: string;
  label: string;
  date?: string; // YYYY-MM-DD, in class; undefined = not announced yet
  units: UnitId[];
  length: number; // real exam length (all MC/TF on scantron, per the syllabus)
  // Earlier units the student can opt to mix into this exam's mock and drills.
  // No Exam 2 sample shows whether it is cumulative, so review is opt-in.
  reviewUnits?: UnitId[];
  // Where the exam's chapters connect — cross-chapter questions are likely here.
  threads?: ExamThread[];
}

export interface ExamThread {
  title: string;
  units: UnitId[];
  detail: string;
  conceptIds: string[]; // concepts to revisit, from the units above
}

// The places where chapters 10, 11, 13, and 14 talk to each other. Each one has
// matching cross-unit contrast sets and cross-chapter questions in the unit files.
const EXAM3_THREADS: ExamThread[] = [
  {
    title: "Intersectionality: race × gender × class",
    units: ["u10", "u11"],
    detail:
      "Black and intersectional feminism (U11) starts from the observation that “all women” claims reflected white, middle- and upper-class women — the same move Unit 10 makes about pan-ethnic labels: “Latino” and “Asian-American” lump together groups with very different outcomes (Cuban refugees vs. recent Mexican immigrants; uneven Asian-American subgroups). One big category hides intersections, so shared interests can’t be presumed — start with coalition-building and listening.",
    conceptIds: ["u11-intersectional-feminism", "u10-pan-ethnic", "u10-race", "u10-ethnicity"],
  },
  {
    title: "Biology vs. social construction",
    units: ["u10", "u11"],
    detail:
      "Both chapters refuse to let biology settle social outcomes. Race: no persuasive biological account of racial differences in outcomes (within-group gaps dwarf between-group gaps; scores rise over time), so sociologists study racialization. Gender: sociobiology (sex determines gender) and radical constructionism (no relationship) are both flawed; the middle position says the significance attached to differences matters far more than the differences. Postmodern feminism echoes radical constructionism.",
    conceptIds: ["u10-racialization", "u10-biological-race", "u11-sociobiology", "u11-radical-constructionism", "u11-significance"],
  },
  {
    title: "Empire, nation-building, and ethnic difference",
    units: ["u10", "u13"],
    detail:
      "Empires (U13: undesignated rule) drew borders blind to ethnicity (U10), leaving ethnic patchworks. Nation-states then tried to make the nation fit the state: forced assimilation (U13) is the state-imposed version of non-consensual assimilation (U10); identity rituals overlay difference; anticolonialism unites groups against former rulers. Many states stay incompletely integrated, facing ethnic-nationalist minorities — and the conflict drives migration (push/pull, networks).",
    conceptIds: ["u10-empire", "u10-assimilation", "u13-forced-assimilation", "u13-identity-rituals", "u13-anticolonialism", "u13-incomplete-integration", "u13-monarchy-empire"],
  },
  {
    title: "Reform vs. revolution",
    units: ["u11", "u13", "u14"],
    detail:
      "Unit 13: most social movements seek reform; revolution (violent overthrow of the political and social order) is exceptional. Liberal feminism is explicitly reform within existing structures; radical feminism demands fundamental restructuring because patriarchy runs through all of society. Labor unions (U14) are a reform-seeking movement for better wages and conditions, now weakened by union-busting — which removes the structural opportunity and people/resources movements need.",
    conceptIds: ["u13-social-movements", "u13-revolution", "u11-liberal-feminism", "u11-radical-feminism", "u14-labor-unions", "u13-structural-opportunity"],
  },
  {
    title: "Inequality across politics and economics",
    units: ["u13", "u14"],
    detail:
      "Markets rest on the fiction of free choice and break down in famine and emergency care, create perverse incentives, and tend toward monopoly (U14) — so real economies are regulated composites. Social rights (U13: state-provided healthcare, education, welfare) are the political answer. Power (U13) shows up economically as corporate concentration (Apple ≈ $5.15T, bigger than all but three national economies) versus unions as the counterweight; government hostility to organizing is politics shaping economic inequality.",
    conceptIds: ["u13-social-rights", "u14-limits-of-markets", "u14-regulated-composites", "u14-monopoly", "u14-corporate-concentration", "u13-power", "u14-labor-unions"],
  },
  {
    title: "Marx, twice",
    units: ["u13", "u14"],
    detail:
      "Unit 13: a Marx-descended explanation of social movements — inherent tensions in social development become intolerable structural contradictions, fueled (for Marx) by absolute inequality (or by relative deprivation). Unit 14: Marx’s M = M′ — capitalism is money seeking interest regardless of what is done; interest conceals exploitation and makes society more divided and less stable. Same idea of built-in instability, two chapters.",
    conceptIds: ["u13-structural-contradictions", "u13-absolute-relative", "u14-marx-capitalism"],
  },
  {
    title: "Gender, race, and work",
    units: ["u10", "u11", "u14"],
    detail:
      "What counts as “work” (U14: any effort, or only effort oriented to a social good?) decides whether unpaid housework — about 7 extra hours a week for cohabiting women (U11) — counts. Rising women’s labor-force participation and a 5% pay gap for young workers (U11) are about occupations, wages, and salaries (U14). Labor as a commodity (U14) explains why U.S. policy has accommodated Latino labor in agriculture and construction, and 19th-century Asian immigrants came as indentured laborers (U10).",
    conceptIds: ["u14-work", "u14-occupation", "u14-commodity", "u11-housework", "u11-workforce-parity", "u10-pan-ethnic"],
  },
  {
    title: "Value conflicts, not just facts",
    units: ["u10", "u11", "u13"],
    detail:
      "Unit 10: how (or whether) to “solve” racial and ethnic difference is a value conflict, not an empirical disagreement. Unit 13: the choice of a definition of power is social — it implies a set of institutions. Unit 11: the five theories of gender inequality differ less on whether outcomes differ than on why and what should be done. When a question asks why a debate can’t be settled by more data, this is the thread.",
    conceptIds: ["u10-value-conflict", "u13-power-definitions", "u11-gender-inequality"],
  },
];

export const EXAMS: ExamDef[] = [
  { id: "exam1", label: "Exam 1", date: "2026-09-24", units: ["u1", "u2", "u3", "u4"], length: 60 },
  { id: "exam2", label: "Exam 2", date: "2026-10-29", units: ["u5", "u6", "u8", "u9"], length: 60, reviewUnits: ["u1", "u2", "u3", "u4"] },
  // Exam 3: chapters 10, 11, 13, 14 only (no review units — scoped by request). Date not announced yet.
  { id: "exam3", label: "Exam 3", units: ["u10", "u11", "u13", "u14"], length: 60, threads: EXAM3_THREADS },
];

export const EXAM_BY_ID: Record<string, ExamDef> = Object.fromEntries(EXAMS.map((e) => [e.id, e]));

// Share of a mixed mock drawn from the review units (the rest stays on the exam's own units).
export const REVIEW_SHARE = 0.2;

// Default exam = the first one not yet in the past (undated counts as upcoming).
export function defaultExamId(today = new Date()): string {
  const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return (EXAMS.find((e) => !e.date || e.date >= iso) ?? EXAMS[EXAMS.length - 1]).id;
}

export const UNIT_BY_ID: Record<string, Unit> = Object.fromEntries(UNITS.map((u) => [u.id, u]));

export const CONCEPT_BY_ID: Record<string, Concept> = Object.fromEntries(
  UNITS.flatMap((u) => u.concepts.map((c) => [c.id, c])),
);

// Which unit a concept / question / contrast set belongs to (ids are unit-prefixed).
export function unitOf(id: string): Unit | undefined {
  return UNIT_BY_ID[id.split("-")[0]];
}

export interface BankQuestion extends Question {
  unitId: UnitId;
}

export const ALL_QUESTIONS: BankQuestion[] = UNITS.flatMap((u) =>
  u.questions.map((q) => ({ ...q, unitId: u.id })),
);

export const QUESTION_BY_ID: Record<string, BankQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q]),
);

export const ALL_CONTRAST_SETS: (ContrastSet & { unitId: UnitId })[] = UNITS.flatMap((u) =>
  u.contrastSets.map((s) => ({ ...s, unitId: u.id })),
);

// Dev-only integrity check: surfaces authoring mistakes in the console instead of
// letting a broken question silently mis-grade.
export function validateUnits(units: Unit[] = UNITS): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  const conceptIds = new Set(units.flatMap((u) => u.concepts.map((c) => c.id)));
  const seen = (id: string) => {
    if (ids.has(id)) problems.push(`duplicate id ${id}`);
    ids.add(id);
  };
  for (const u of units) {
    u.concepts.forEach((c) => seen(c.id));
    for (const s of u.contrastSets) {
      seen(s.id);
      s.conceptIds.forEach((c) => conceptIds.has(c) || problems.push(`${s.id}: unknown concept ${c}`));
    }
    for (const f of u.falseFriends) {
      seen(f.id);
      if (!conceptIds.has(f.conceptId)) problems.push(`${f.id}: unknown concept ${f.conceptId}`);
    }
    u.magnitudes.forEach((m) => seen(m.id));
    for (const q of u.questions) {
      seen(q.id);
      const correct = q.options.filter((o) => o.correct).length;
      if (correct !== 1) problems.push(`${q.id}: ${correct} correct options`);
      if (q.format === "tf" && (q.options.length !== 2 || q.options[0].text !== "True" || q.options[1].text !== "False"))
        problems.push(`${q.id}: tf options must be [True, False]`);
      q.options.forEach((o, i) => o.why.trim() || problems.push(`${q.id}: option ${i} has no why`));
      q.conceptIds.forEach((c) => conceptIds.has(c) || problems.push(`${q.id}: unknown concept ${c}`));
    }
  }
  for (const e of EXAMS)
    for (const t of e.threads ?? [])
      t.conceptIds.forEach((c) => conceptIds.has(c) || problems.push(`${e.id} thread "${t.title}": unknown concept ${c}`));
  return problems;
}

if (import.meta.env.DEV) {
  const problems = validateUnits();
  if (problems.length) console.warn("[soc105] content problems:\n" + problems.join("\n"));
}
